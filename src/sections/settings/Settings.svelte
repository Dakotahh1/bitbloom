<script lang="ts">
  // Every preference in one place, grouped by topic, with live previews.
  import Icon from '$lib/components/Icon.svelte';
  import Button from '$lib/components/Button.svelte';
  import Switch from '$lib/components/Switch.svelte';
  import Segmented from '$lib/components/Segmented.svelte';
  import Modal from '$lib/components/Modal.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import { BODIES, type AccessoryId, type BodyId, type LeafId } from '$lib/companion/looks';
  import { companionStage, say } from '$lib/companion/brain.svelte';
  import { settings, resetSettings, type Chattiness, type ThemeId } from '$lib/state/settings.svelte';
  import { progress, exportProgress, importProgress, resetProgress } from '$lib/state/progress.svelte';
  import { clearDrafts } from '$lib/state/drafts';
  import { clearAttempts } from '$lib/state/attempts';
  import { closeGlobal } from '$lib/state/nav.svelte';
  import { isUnlocked, UNLOCKS, type Unlock } from '$lib/gamification/rewards';
  import Backdrop from '$lib/ui/Backdrop.svelte';
  import type { BackdropId } from '$lib/ui/backdrops';
  import { THEMES } from '$lib/ui/themes';
  import { highlightCode } from '$lib/editor/highlight';
  import { toast } from '$lib/ui/toast.svelte';
  import { sfx } from '$lib/ui/audio';
  import { openTour } from '$lib/tour/tour.svelte';
  import type { IconName } from '$lib/icons';
  import NicknameForm from '$lib/ranking/NicknameForm.svelte';
  import {
    leaveRanking,
    ranking,
    rankingAvailable,
    rankingBackup,
    RankingError,
    restoreRanking,
  } from '$lib/ranking/ranking.svelte';

  const ALL_GROUPS: { id: string; label: string; icon: IconName }[] = [
    { id: 'apariencia', label: 'Apariencia', icon: 'palette' },
    { id: 'editor', label: 'Editor', icon: 'code' },
    { id: 'companero', label: 'Compañero', icon: 'plant' },
    { id: 'aprendizaje', label: 'Aprendizaje', icon: 'graduation-cap' },
    { id: 'sonido', label: 'Sonido', icon: 'speaker-high' },
    { id: 'ayuda', label: 'Ayuda', icon: 'question' },
    { id: 'ranking', label: 'Ranking', icon: 'ranking' },
    { id: 'datos', label: 'Perfil y datos', icon: 'user-circle' },
  ];
  const GROUPS = ALL_GROUPS.filter((g) => rankingAvailable || g.id !== 'ranking');

  const BACKDROPS = UNLOCKS.filter((u) => u.kind === 'backdrop');
  const themeNote = $derived(THEMES.find((t) => t.id === settings.theme)?.note);

  const stage = $derived((void progress.xp, companionStage()));
  const sample = `#include <stdio.h>

int main(void) {
    int n = 5;
    for (int i = 1; i <= n; i++) {
        printf("%d x 2 = %d\\n", i, i * 2);
    }
    return 0;
}`;
  const sampleHtml = highlightCode(sample, 'c');

  let current = $state('apariencia');
  let scroller = $state<HTMLElement>();

  function goTo(id: string) {
    current = id;
    scroller?.querySelector(`#set-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function onScroll() {
    if (!scroller) return;
    const top = scroller.getBoundingClientRect().top;
    for (const g of [...GROUPS].reverse()) {
      const el = scroller.querySelector(`#set-${g.id}`);
      if (el && el.getBoundingClientRect().top - top < 140) {
        current = g.id;
        break;
      }
    }
  }

  function setTheme(id: ThemeId) {
    if (!isUnlocked(progress, 'theme', id)) {
      toast({
        title: 'Tema bloqueado',
        message: UNLOCKS.find((u) => u.kind === 'theme' && u.id === id)?.how ?? '',
        tone: 'info',
        icon: 'lock-simple',
      });
      return;
    }
    settings.theme = id;
  }

  function setBackdrop(u: Unlock) {
    if (!u.test(progress)) {
      toast({ title: 'Fondo bloqueado', message: u.how, tone: 'info', icon: 'lock-simple' });
      return;
    }
    settings.backdrop = u.id as BackdropId;
  }

  function pick(kind: 'body' | 'leaf' | 'accessory', id: string) {
    if (!isUnlocked(progress, kind, id)) {
      toast({
        title: 'Todavía bloqueado',
        message: UNLOCKS.find((u) => u.kind === kind && u.id === id)?.how ?? '',
        tone: 'info',
        icon: 'lock-simple',
      });
      return;
    }
    settings.companion[kind] = id;
  }

  const TALK_NOTE: Record<Chattiness, string> = {
    nunca: 'Solo responde cuando le haces clic. Si tiene una pista, aparece una ampolleta a su lado.',
    poco: 'Te avisa cuando subes de nivel, ganas un logro o cumples la meta. Las pistas esperan a que las pidas.',
    normal: 'Además comenta de vez en cuando lo que haces, sin repetirse más de una vez cada minuto y medio.',
  };

  function previewPip() {
    say(
      `Hola${settings.profile.name ? `, ${settings.profile.name}` : ''}. Así voy a hablarte. ¿Te gusta?`,
      'happy',
      5,
      'asked',
    );
  }

  // ---- data ----
  let confirmReset = $state(false);
  let fileInput = $state<HTMLInputElement>();
  let storage = $state<{ used: number; quota: number } | null>(null);
  let cachedRuntimes = $state(0);
  let offlineReady = $state(false);

  async function refreshStorage() {
    try {
      offlineReady = !!navigator.serviceWorker?.controller;
      const est = await navigator.storage?.estimate?.();
      if (est) storage = { used: est.usage ?? 0, quota: est.quota ?? 0 };
      if ('caches' in window) {
        let n = 0;
        for (const k of (await caches.keys()).filter((k) => k.includes('runtime')))
          n += (await (await caches.open(k)).keys()).length;
        cachedRuntimes = n;
      }
    } catch {
      storage = null;
    }
  }
  $effect(() => {
    refreshStorage();
  });

  const mb = (n: number) => `${(n / 1024 / 1024).toFixed(n > 1024 * 1024 * 100 ? 0 : 1)} MB`;

  function download() {
    const blob = new Blob([exportProgress({ ranking: rankingBackup() })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `bitbloom-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast({
      title: 'Progreso exportado',
      message: 'Guarda el archivo para restaurarlo en otro equipo.',
      tone: 'success',
      icon: 'download-simple',
    });
  }

  async function upload(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = importProgress(text);
    if (ok) restoreRanking(JSON.parse(text).ranking);
    toast(
      ok
        ? {
            title: 'Progreso importado',
            message: 'Todo quedó como en el archivo.',
            tone: 'success',
            icon: 'upload-simple',
          }
        : {
            title: 'Archivo no válido',
            message: 'Debe ser un respaldo exportado desde Bitbloom.',
            tone: 'danger',
            icon: 'warning',
          },
    );
    input.value = '';
  }

  function doReset() {
    resetProgress();
    clearDrafts();
    clearAttempts();
    confirmReset = false;
    toast({
      title: 'Progreso reiniciado',
      message: 'Empiezas de cero. Tus ajustes se mantienen.',
      tone: 'info',
      icon: 'arrow-counter-clockwise',
    });
  }

  async function freeRuntimes() {
    if (!('caches' in window)) return;
    for (const k of await caches.keys()) if (k.includes('runtime')) await caches.delete(k);
    toast({
      title: 'Compiladores liberados',
      message: 'Se volverán a descargar la próxima vez que ejecutes código.',
      tone: 'info',
      icon: 'trash',
    });
    refreshStorage();
  }

  const NAMES: Record<string, string> = Object.fromEntries(UNLOCKS.map((u) => [`${u.kind}:${u.id}`, u.name]));

  let confirmLeave = $state(false);
  let leaving = $state(false);
  let leaveError = $state('');

  function joined(nickname: string, wasIn: boolean) {
    toast({
      title: wasIn ? 'Apodo guardado' : 'Ya estás en el ranking',
      message: wasIn
        ? `Ahora apareces como ${nickname}.`
        : `Tus próximos resultados en juegos y desafíos entran como ${nickname}.`,
      tone: 'success',
      icon: 'ranking',
    });
  }

  async function leave() {
    leaving = true;
    leaveError = '';
    try {
      await leaveRanking();
      confirmLeave = false;
      toast({
        title: 'Saliste del ranking',
        message: 'Tu apodo y tus resultados se borraron del servidor.',
        tone: 'info',
        icon: 'sign-out',
      });
    } catch (e) {
      leaveError = e instanceof RankingError ? e.message : 'No se pudo salir del ranking. Prueba más tarde.';
    } finally {
      leaving = false;
    }
  }
</script>

<div class="settings">
  <nav class="side" aria-label="Categorías de ajustes">
    <button class="back" onclick={closeGlobal}><Icon name="arrow-left" size={16} /> Volver</button>
    {#each GROUPS as g (g.id)}
      <button class:on={current === g.id} onclick={() => goTo(g.id)}>
        <Icon name={g.icon} size={18} />
        {g.label}
      </button>
    {/each}
  </nav>

  <div class="content" bind:this={scroller} onscroll={onScroll}>
    <div class="inner">
      <header class="page-head">
        <h1>Ajustes</h1>
        <p class="muted">Todo se guarda solo, en este navegador.</p>
      </header>

      <section class="card" id="set-apariencia">
        <h2><Icon name="palette" size={20} /> Apariencia</h2>
        <p class="label">Tema</p>
        <div class="themes">
          {#each THEMES as t (t.id)}
            {@const locked = !isUnlocked(progress, 'theme', t.id)}
            <button
              class="theme"
              class:on={settings.theme === t.id}
              class:locked
              aria-pressed={settings.theme === t.id}
              onclick={() => setTheme(t.id)}
            >
              <span class="sw">
                {#each t.colors as c (c)}<span style="background: {c}"></span>{/each}
              </span>
              <span class="tn">
                {#if locked}<Icon name="lock-simple" size={13} />{/if}
                {t.name}
              </span>
            </button>
          {/each}
        </div>
        {#if themeNote}<p class="hint note">{themeNote}</p>{/if}
        <div class="field">
          <div class="ft">
            <span>Tamaño de la interfaz</span><span class="val">{Math.round(settings.uiScale * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.85"
            max="1.3"
            step="0.05"
            bind:value={settings.uiScale}
            aria-label="Tamaño de la interfaz"
          />
        </div>
        <div class="field row">
          <span>Densidad</span>
          <Segmented
            size="sm"
            bind:value={settings.density}
            options={[
              { value: 'comfortable', label: 'Cómoda' },
              { value: 'compact', label: 'Compacta' },
            ]}
            label="Densidad"
          />
        </div>
        <div class="field row">
          <span>Animaciones</span>
          <Segmented
            size="sm"
            bind:value={settings.motion}
            options={[
              { value: 'auto', label: 'Según el sistema' },
              { value: 'full', label: 'Todas' },
              { value: 'reduced', label: 'Reducidas' },
            ]}
            label="Animaciones"
          />
        </div>
        <p class="label">Fondo</p>
        <div class="themes">
          {#each BACKDROPS as u (u.id)}
            {@const locked = !u.test(progress)}
            <button
              class="theme"
              class:on={settings.backdrop === u.id}
              class:locked
              aria-pressed={settings.backdrop === u.id}
              title={locked ? u.how : undefined}
              onclick={() => setBackdrop(u)}
            >
              <span class="sw bd"><Backdrop id={u.id as BackdropId} preview /></span>
              <span class="tn">
                {#if locked}<Icon name="lock-simple" size={13} />{/if}
                {u.name}
              </span>
            </button>
          {/each}
        </div>
        {#if settings.theme === 'contraste' && settings.backdrop !== 'liso'}
          <p class="hint">Alto contraste no muestra fondos, para que nada compita con el texto.</p>
        {/if}
      </section>

      <section class="card" id="set-editor">
        <h2><Icon name="code" size={20} /> Editor</h2>
        <div class="editor-grid">
          <div class="stack">
            <div class="field">
              <span>Fuente</span>
              <Segmented
                size="sm"
                bind:value={settings.editor.font}
                options={[
                  { value: 'atkinson', label: 'Atkinson' },
                  { value: 'recursive', label: 'Recursive' },
                  { value: 'casual', label: 'A mano' },
                  { value: 'monocraft', label: 'Monocraft' },
                  { value: 'system', label: 'Sistema' },
                ]}
                label="Fuente del código"
              />
            </div>
            <div class="field">
              <div class="ft">
                <span>Tamaño de letra</span><span class="val">{settings.editor.fontSize}px</span>
              </div>
              <input
                type="range"
                min="12"
                max="22"
                step="1"
                bind:value={settings.editor.fontSize}
                aria-label="Tamaño de letra del código"
              />
            </div>
            <div class="field">
              <div class="ft">
                <span>Interlineado</span><span class="val">{settings.editor.lineHeight.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="1.3"
                max="2"
                step="0.1"
                bind:value={settings.editor.lineHeight}
                aria-label="Interlineado del código"
              />
            </div>
            <div class="field">
              <span>Sangría</span>
              <Segmented
                size="sm"
                bind:value={settings.editor.tabSize}
                options={[
                  { value: 2, label: '2 espacios' },
                  { value: 4, label: '4 espacios' },
                ]}
                label="Sangría"
              />
            </div>
          </div>
          <pre class="preview" style="tab-size: {settings.editor.tabSize}"><code>{@html sampleHtml}</code
            ></pre>
        </div>
        <Switch bind:checked={settings.editor.lineNumbers} label="Números de línea" />
        <Switch bind:checked={settings.editor.wrap} label="Ajustar líneas largas" />
        <Switch bind:checked={settings.editor.autoClose} label="Cerrar paréntesis y comillas" />
        <Switch bind:checked={settings.editor.highlightLine} label="Resaltar la línea actual" />
        <Switch
          bind:checked={settings.editor.liveCheck}
          label="Revisar errores mientras escribes"
          description="Marca los errores de compilación con una línea ondulada antes de ejecutar."
        />
        <Switch
          bind:checked={settings.editor.ligatures}
          label="Ligaduras tipográficas"
          description="Dibuja símbolos como <= o != como un solo signo. Mejor dejarlo apagado mientras aprendes."
        />
      </section>

      <section class="card" id="set-companero">
        <h2><Icon name="plant" size={20} /> Compañero</h2>
        <div class="pip-row">
          <div class="pip-preview">
            <Pip
              size={120}
              {stage}
              mood="happy"
              body={settings.companion.body as BodyId}
              leaf={settings.companion.leaf as LeafId}
              accessory={settings.companion.accessory as AccessoryId}
            />
          </div>
          <div class="pip-fields">
            <label class="text-field">
              <span>Nombre</span>
              <input bind:value={settings.companion.name} maxlength="16" placeholder="Pip" />
            </label>
            <p class="label">Color</p>
            <div class="swatches">
              {#each Object.entries(BODIES) as [id, c] (id)}
                {@const locked = !isUnlocked(progress, 'body', id)}
                <button
                  class="swatch"
                  class:on={settings.companion.body === id}
                  class:locked
                  style="--c: {c.base}"
                  onclick={() => pick('body', id)}
                  title={locked
                    ? UNLOCKS.find((u) => u.kind === 'body' && u.id === id)?.how
                    : NAMES[`body:${id}`]}
                  aria-label={NAMES[`body:${id}`]}
                >
                  {#if locked}<Icon name="lock-simple" size={12} />{/if}
                </button>
              {/each}
            </div>
            <p class="label">Hoja y accesorio</p>
            <div class="chips">
              {#each UNLOCKS.filter((u) => u.kind === 'leaf' || u.kind === 'accessory') as u (u.kind + u.id)}
                {@const locked = !u.test(progress)}
                {@const kind = u.kind as 'leaf' | 'accessory'}
                <button
                  class="chip"
                  class:on={settings.companion[kind] === u.id}
                  class:locked
                  onclick={() => pick(kind, u.id)}
                  title={locked ? u.how : u.name}
                >
                  {#if locked}<Icon name="lock-simple" size={12} />{/if}{u.name}
                </button>
              {/each}
            </div>
          </div>
        </div>
        <Switch
          bind:checked={settings.companion.enabled}
          label="Mostrar a {settings.companion.name || 'Pip'}"
          description="Te acompaña en todas las secciones con consejos y avisos."
        />
        <div class="field row">
          <span>Personalidad</span>
          <Segmented
            size="sm"
            bind:value={settings.companion.personality}
            options={[
              { value: 'entusiasta', label: 'Entusiasta' },
              { value: 'tranquilo', label: 'Tranquilo' },
              { value: 'bromista', label: 'Bromista' },
            ]}
            label="Personalidad"
          />
        </div>
        <div class="field row">
          <span>Cuándo habla</span>
          <Segmented
            size="sm"
            bind:value={settings.companion.chattiness}
            options={[
              { value: 'nunca', label: 'Si le hablo' },
              { value: 'poco', label: 'Lo importante' },
              { value: 'normal', label: 'Seguido' },
            ]}
            label="Cuándo habla"
          />
        </div>
        <p class="hint">{TALK_NOTE[settings.companion.chattiness]}</p>
        <div class="field row">
          <span>Lado de la pantalla</span>
          <Segmented
            size="sm"
            bind:value={settings.companion.side}
            options={[
              { value: 'right', label: 'Derecha' },
              { value: 'left', label: 'Izquierda' },
            ]}
            label="Lado"
          />
        </div>
        <Switch
          bind:checked={settings.companion.mini}
          label="Versión pequeña"
          description="Ocupa menos espacio y se asoma desde la esquina."
        />
        <Switch
          bind:checked={settings.companion.roam}
          label="Pasear por la pantalla"
          description="De vez en cuando camina, se asoma por los bordes o se sube a una tarjeta. Nunca mientras escribes."
        />
        <div class="actions">
          <Button icon="chat-circle-dots" onclick={previewPip}>Que diga algo</Button>
        </div>
      </section>

      <section class="card" id="set-aprendizaje">
        <h2><Icon name="graduation-cap" size={20} /> Aprendizaje</h2>
        <div class="field row">
          <span>Meta diaria</span>
          <Segmented
            size="sm"
            bind:value={settings.learning.dailyGoal}
            options={[
              { value: 20, label: '20 XP' },
              { value: 40, label: '40 XP' },
              { value: 60, label: '60 XP' },
              { value: 100, label: '100 XP' },
            ]}
            label="Meta diaria"
          />
        </div>
        <p class="hint">Un ejercicio fácil da 10 XP, uno medio 20 y uno difícil 35. Leer una lección da 5.</p>
        <div class="field row">
          <span>Ver la solución</span>
          <Segmented
            size="sm"
            bind:value={settings.learning.solutionPolicy}
            options={[
              { value: 'aprobado', label: 'Al resolverlo' },
              { value: 'intentos', label: 'Tras 5 intentos' },
              { value: 'siempre', label: 'Siempre' },
            ]}
            label="Cuándo ver la solución"
          />
        </div>
        <div class="field row">
          <span>Recordarme descansar</span>
          <Segmented
            size="sm"
            bind:value={settings.learning.breakReminderMin}
            options={[
              { value: 0, label: 'Nunca' },
              { value: 25, label: '25 min' },
              { value: 50, label: '50 min' },
              { value: 90, label: '90 min' },
            ]}
            label="Recordatorio de descanso"
          />
        </div>
      </section>

      <section class="card" id="set-sonido">
        <h2><Icon name="speaker-high" size={20} /> Sonido</h2>
        <Switch
          bind:checked={settings.sound}
          label="Sonidos"
          description="Efectos al resolver, fallar o desbloquear algo."
        />
        <div class="field">
          <div class="ft">
            <span>Volumen</span><span class="val">{Math.round(settings.volume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            bind:value={settings.volume}
            onchange={() => sfx('success')}
            aria-label="Volumen"
            disabled={!settings.sound}
          />
        </div>
      </section>

      <section class="card" id="set-ayuda">
        <h2><Icon name="question" size={20} /> Ayuda</h2>
        <div class="action-row">
          <div>
            <strong>Recorrido por Bitbloom</strong>
            <p class="muted">Cada sección con un ejemplo que puedes probar ahí mismo.</p>
          </div>
          <Button icon="compass" onclick={() => openTour()}>Ver el recorrido</Button>
        </div>
        <div class="action-row">
          <div>
            <strong>Presentación</strong>
            <p class="muted">La animación del comienzo, seguida del recorrido.</p>
          </div>
          <Button variant="ghost" icon="play" onclick={() => openTour({ intro: true })}>
            Verla de nuevo
          </Button>
        </div>
      </section>

      {#if rankingAvailable}
        <section class="card" id="set-ranking">
          <h2><Icon name="ranking" size={20} /> Ranking</h2>
          {#if ranking.me}
            <p class="muted">
              Participas como <b>{ranking.me.nickname}</b>. Tu mejor resultado en cada nivel de los juegos y
              en cada desafío entra al ranking de la semana y al histórico.
            </p>
            <NicknameForm onsaved={(n) => joined(n, true)} />
            <div class="danger soft">
              <div>
                <strong>Salir del ranking</strong>
                <p class="muted">Borra tu apodo y tus resultados del servidor. Tu progreso aquí no cambia.</p>
              </div>
              <Button variant="ghost" icon="sign-out" onclick={() => (confirmLeave = true)}>Salir</Button>
            </div>
          {:else}
            <p class="muted">
              Compite con otros estudiantes en los juegos y desafíos. Solo se guardan un apodo y tus mejores
              resultados, nada más sobre ti.
            </p>
            <NicknameForm onsaved={(n) => joined(n, false)} />
          {/if}
        </section>
      {/if}

      <section class="card" id="set-datos">
        <h2><Icon name="user-circle" size={20} /> Perfil y datos</h2>
        <label class="text-field">
          <span>Tu nombre</span>
          <input bind:value={settings.profile.name} maxlength="24" placeholder="¿Cómo te llamamos?" />
        </label>
        <p class="hint">
          Tu progreso vive solo en este navegador, sin cuentas. Exporta un respaldo para pasarlo a otro equipo{ranking.me
            ? '; incluye tu apodo del ranking'
            : ''}.
        </p>
        <div class="actions">
          <Button icon="download-simple" onclick={download}>Exportar progreso</Button>
          <Button icon="upload-simple" onclick={() => fileInput?.click()}>Importar progreso</Button>
          <input type="file" accept="application/json,.json" hidden bind:this={fileInput} onchange={upload} />
        </div>
        {#if storage}
          <div class="storage">
            <span>
              Espacio usado: <b>{mb(storage.used)}</b>{cachedRuntimes
                ? ', incluidos los compiladores guardados para usar sin conexión'
                : ''}
            </span>
            {#if cachedRuntimes}<Button size="sm" variant="ghost" icon="trash" onclick={freeRuntimes}>
                Liberar compiladores
              </Button>{/if}
          </div>
        {/if}
        {#if offlineReady}
          <p class="offline">
            <Icon name="check-circle" size={16} /> Disponible sin conexión: la app quedó guardada en este navegador.
          </p>
        {/if}
        <div class="danger">
          <div>
            <strong>Reiniciar progreso</strong>
            <p class="muted">Borra XP, logros, ejercicios, borradores y agenda. Los ajustes se mantienen.</p>
          </div>
          <Button variant="danger" icon="arrow-counter-clockwise" onclick={() => (confirmReset = true)}>
            Reiniciar
          </Button>
        </div>
        <div class="danger soft">
          <div>
            <strong>Restablecer ajustes</strong>
            <p class="muted">Vuelve a los valores por defecto de apariencia, editor y compañero.</p>
          </div>
          <Button variant="ghost" onclick={resetSettings}>Restablecer</Button>
        </div>
      </section>
    </div>
  </div>
</div>

<Modal bind:open={confirmLeave} title="¿Salir del ranking?" width="440px">
  <p>Se borrarán tu apodo y todos tus resultados del ranking. Si vuelves, empiezas desde cero.</p>
  {#if leaveError}<p class="leave-error" role="alert">{leaveError}</p>{/if}
  {#snippet footer()}
    <Button variant="ghost" onclick={() => (confirmLeave = false)}>Cancelar</Button>
    <Button variant="danger" icon="sign-out" loading={leaving} onclick={leave}>Sí, salir</Button>
  {/snippet}
</Modal>

<Modal bind:open={confirmReset} title="¿Reiniciar todo el progreso?" width="440px">
  <p>
    Se borrarán tu XP, nivel, racha, logros, ejercicios resueltos, borradores y agenda. No se puede deshacer.
  </p>
  <p class="muted" style="margin-top: 8px">Si quieres guardar una copia, exporta tu progreso antes.</p>
  {#snippet footer()}
    <Button variant="ghost" onclick={() => (confirmReset = false)}>Cancelar</Button>
    <Button variant="danger" icon="trash" onclick={doReset}>Sí, borrar todo</Button>
  {/snippet}
</Modal>

<style>
  .settings {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: 230px 1fr;
    background: var(--bg);
    z-index: 5;
  }
  .side {
    padding: var(--sp-5) var(--sp-3);
    border-right: var(--bw) solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .side button {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: var(--r-sm);
    font-weight: 600;
    font-size: var(--text-sm);
    color: var(--ink-2);
    text-align: left;
  }
  .side button:hover {
    background: var(--surface-2);
    color: var(--ink);
  }
  .side button.on {
    background: var(--accent-soft);
    color: var(--ink);
  }
  .side .back {
    margin-bottom: var(--sp-3);
    color: var(--ink-3);
  }
  .content {
    overflow: auto;
    scroll-behavior: smooth;
  }
  .inner {
    max-width: 820px;
    margin: 0 auto;
    padding: var(--sp-6) var(--sp-6) var(--sp-16);
    display: grid;
    gap: var(--sp-5);
  }
  h1 {
    font-size: var(--text-4xl);
  }
  .card {
    background: var(--surface-1);
    border-radius: var(--r-lg);
    padding: var(--sp-5);
    box-shadow: 0 0 0 var(--bw) var(--line);
    display: grid;
    gap: 14px;
    scroll-margin-top: 20px;
  }
  h2 {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: var(--text-xl);
  }
  h2 :global(svg) {
    color: var(--accent);
  }
  .label {
    font: 800 var(--text-sm) / 1 var(--font-display);
    color: var(--ink-2);
  }
  .themes {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
    gap: 10px;
  }
  .theme {
    display: grid;
    gap: 8px;
    padding: 8px;
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
    text-align: left;
  }
  .theme:hover {
    border-color: var(--line-strong);
  }
  .theme.on {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }
  .theme.locked {
    opacity: 0.6;
  }
  .sw {
    display: flex;
    height: 44px;
    border-radius: 10px;
    overflow: hidden;
    border: 2px solid color-mix(in oklab, var(--ink) 22%, transparent);
  }
  .sw span {
    flex: 1;
  }
  .sw.bd {
    position: relative;
    background: var(--bg);
  }
  .note {
    margin-top: 8px;
  }
  .tn {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: var(--text-sm);
    font-weight: 700;
  }
  .stack {
    display: grid;
    gap: 14px;
  }
  .field {
    display: grid;
    gap: 8px;
  }
  .field.row {
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: 14px;
  }
  .field > span,
  .ft span:first-child {
    font-weight: 600;
  }
  .ft {
    display: flex;
    justify-content: space-between;
  }
  .val {
    font: 800 var(--text-sm) / 1.4 var(--font-display);
    color: var(--accent-text);
  }
  input[type='range'] {
    width: 100%;
  }
  .hint {
    font-size: var(--text-sm);
    color: var(--ink-3);
    margin-top: -6px;
  }
  .editor-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--sp-5);
    align-items: start;
  }
  .preview {
    margin: 0;
    padding: 14px 16px;
    border-radius: var(--r-md);
    background: var(--code-bg, var(--surface-2));
    border: var(--bw) solid var(--line);
    font-family: var(--font-code);
    font-size: var(--code-size);
    line-height: var(--code-line-height);
    overflow: auto;
    white-space: pre;
  }
  .pip-row {
    display: grid;
    grid-template-columns: 170px 1fr;
    gap: var(--sp-5);
    align-items: center;
  }
  .pip-preview {
    display: grid;
    place-items: center;
    padding: 14px 0;
    border-radius: var(--r-lg);
    background: radial-gradient(circle at 50% 60%, var(--accent-soft), transparent 70%);
  }
  .pip-fields {
    display: grid;
    gap: 10px;
  }
  .text-field {
    display: grid;
    gap: 6px;
    font-weight: 600;
  }
  .text-field input {
    padding: 9px 12px;
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
    background: var(--surface-2);
    color: var(--ink);
    font: inherit;
    font-weight: 500;
    max-width: 320px;
  }
  .text-field input:focus {
    outline: none;
    border-color: var(--accent);
  }
  .swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .swatch {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: var(--c);
    border: 3px solid var(--outline);
    display: grid;
    place-items: center;
    color: #0b1015;
    transition: transform var(--dur-1) var(--ease-spring);
  }
  .swatch:hover {
    transform: scale(1.1);
  }
  .swatch.on {
    box-shadow:
      0 0 0 3px var(--bg),
      0 0 0 6px var(--accent);
  }
  .swatch.locked {
    filter: grayscale(0.8) brightness(0.6);
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 7px 13px;
    border-radius: var(--r-pill);
    background: var(--surface-2);
    font: 700 var(--text-sm) / 1 var(--font-display);
  }
  .chip.on {
    background: var(--accent);
    color: var(--accent-ink);
    box-shadow: inset 0 -2px 0 var(--accent-deep);
  }
  .chip.locked {
    color: var(--ink-3);
    background: transparent;
    box-shadow: inset 0 0 0 1.5px var(--line);
  }
  .actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }
  .storage {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    font-size: var(--text-sm);
    color: var(--ink-2);
  }
  .offline {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: var(--text-sm);
    color: var(--success);
  }
  .danger {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    padding: 14px;
    border-radius: var(--r-md);
    border: var(--bw) solid color-mix(in oklab, var(--danger) 50%, var(--line));
  }
  .danger.soft {
    border-color: var(--line);
  }
  .danger .muted {
    font-size: var(--text-sm);
  }
  .action-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
    padding: 14px;
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
  }
  .action-row .muted {
    font-size: var(--text-sm);
  }
  .leave-error {
    margin-top: 8px;
    color: var(--danger);
  }
  @media (max-width: 860px) {
    .settings {
      grid-template-columns: 1fr;
      grid-template-rows: auto 1fr;
    }
    .side {
      flex-direction: row;
      overflow-x: auto;
      border-right: 0;
      border-bottom: var(--bw) solid var(--line);
      padding: var(--sp-2);
    }
    .side button {
      white-space: nowrap;
    }
    .editor-grid,
    .pip-row {
      grid-template-columns: 1fr;
    }
    .field.row {
      grid-template-columns: 1fr;
    }
  }
</style>
