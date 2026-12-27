import { useState, type CSSProperties } from 'react'
import { accentPresets, type AccentColor } from '../tokens'
import { BottomDialog, FocusCard, FloatingNavBar, GroupedList, GroupedListRow, Icon, OneButton, OneSlider, OneSwitch } from '../components/OneUI'
import { OneUILayout, SplitPaneLayout } from '../layouts/OneUILayout'

function ShowcasePage() {
  const [dark, setDark] = useState(false)
  const [accent, setAccent] = useState<AccentColor>(accentPresets[0].value)
  const [wifi, setWifi] = useState(true)
  const [notifications, setNotifications] = useState(false)
  const [volume, setVolume] = useState(68)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('Showcase')
  const activeAccent = accentPresets.find((preset) => preset.value === accent)?.name ?? 'Custom'

  return (
    <div className={dark ? 'app-shell dark' : 'app-shell'} style={{ '--accent': accent } as CSSProperties}>
      <OneUILayout
        eyebrow="PROJECT TAJA  /  PLAYGROUND"
        title="One UI, your way."
        description="A living collection of soft geometry, thoughtful motion, and the details that make an interface feel like home."
        headerActions={<button className="icon-button theme-button" type="button" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} onClick={() => setDark(!dark)}><Icon name={dark ? 'sun' : 'moon'} /></button>}
      >
        <div className="showcase-grid">
          <div className="primary-column">
            <FocusCard title="Make it yours" description="A few small choices, a whole new feeling." className="accent-card">
              <div className="accent-options" role="radiogroup" aria-label="Accent color">
                {accentPresets.map((preset) => (
                  <button key={preset.value} type="button" className={`accent-option ${accent === preset.value ? 'selected' : ''}`} style={{ '--swatch': preset.value } as CSSProperties} role="radio" aria-checked={accent === preset.value} aria-label={preset.name} onClick={() => setAccent(preset.value)}>
                    <span className="accent-dot" />
                  </button>
                ))}
                <span className="accent-name">{activeAccent}</span>
              </div>
              <GroupedList>
                <GroupedListRow icon={<Icon name="palette" />} title="Accent color" subtitle={`A little color goes a long way · ${activeAccent}`} />
                <GroupedListRow icon={<Icon name="display" />} title="Appearance" subtitle={dark ? 'True AMOLED dark' : 'Soft light'} trailing={<OneSwitch checked={dark} onChange={setDark} label="Dark appearance" />} />
              </GroupedList>
            </FocusCard>

            <FocusCard title="The building blocks" description="Reusable pieces, ready for your next idea." action={<span className="live-badge"><span /> LIVE</span>}>
              <div className="button-row"><OneButton onClick={() => setDialogOpen(true)}>Try a bottom sheet <Icon name="arrow" size={17} /></OneButton><OneButton variant="tonal">Tonal button</OneButton><OneButton variant="ghost">Ghost</OneButton></div>
              <div className="component-divider" />
              <GroupedList>
                <GroupedListRow icon={<Icon name="wifi" />} title="Wi-Fi" subtitle="Studio network · Excellent" trailing={<OneSwitch checked={wifi} onChange={setWifi} label="Wi-Fi" />} />
                <GroupedListRow icon={<Icon name="bell" />} title="Notifications" subtitle="Let the important things in" trailing={<OneSwitch checked={notifications} onChange={setNotifications} label="Notifications" />} />
              </GroupedList>
              <div className="slider-wrap"><OneSlider label="Media volume" value={volume} onChange={setVolume} /></div>
            </FocusCard>

            <FocusCard title="Soft by design" description="Motion that feels natural, surfaces with depth.">
              <div className="principle-grid">
                <div className="principle"><span className="principle-icon"><Icon name="sun" /></span><span><strong>Focus blocks</strong><small>Clarity through grouping</small></span></div>
                <div className="principle"><span className="principle-icon"><Icon name="search" /></span><span><strong>Easy to reach</strong><small>Comfortable, one-handed</small></span></div>
              </div>
            </FocusCard>
          </div>

          <div className="preview-column">
            <FocusCard title="A little preview" description="A familiar home for everyday things." className="device-card">
              <SplitPaneLayout
                sidebar={<><div className="device-status"><span>9:41</span><span><Icon name="wifi" size={15} /> ◔</span></div><h3>Settings</h3><div className="device-search"><Icon name="search" size={16} /> Search settings</div><GroupedList className="device-list"><GroupedListRow icon={<Icon name="wifi" size={17} />} title="Connections" subtitle="Wi-Fi, Bluetooth" /><GroupedListRow icon={<Icon name="display" size={17} />} title="Display" subtitle="Brightness, eye comfort" /><GroupedListRow icon={<Icon name="bell" size={17} />} title="Notifications" subtitle="Status bar, do not disturb" /></GroupedList></>}
              >
                <div className="preview-detail">
                  <span className="preview-kicker">YOUR SPACE</span>
                  <div className="weather-visual">☀️</div>
                  <strong>Good afternoon</strong>
                  <span>Your day, at a glance.</span>
                  <div className="weather-temp">72°</div>
                  <div className="weather-place">San Francisco · Mostly sunny</div>
                  <div className="preview-widget"><span>SCREEN TIME</span><strong>2h 34m</strong><small>Looking good today</small></div>
                </div>
              </SplitPaneLayout>
              <p className="preview-caption">One idea, many directions. This responsive split view is ready to become your next experiment.</p>
            </FocusCard>
            <FocusCard title="A good place to start" description="The details are yours to play with.">
              <GroupedList>
                <GroupedListRow icon={<span className="emoji-icon">🎨</span>} title="Design tokens" subtitle="Colors, type, spacing & more" />
                <GroupedListRow icon={<span className="emoji-icon">🧩</span>} title="Component library" subtitle="Small, accessible building blocks" />
                <GroupedListRow icon={<span className="emoji-icon">✨</span>} title="Your next idea" subtitle="Start somewhere lovely" />
              </GroupedList>
            </FocusCard>
          </div>
        </div>
        <footer className="page-footer"><span>Made for the next thing.</span><span>Project Taja <span className="footer-dot">·</span> v1.0</span></footer>
      </OneUILayout>
      <FloatingNavBar active={activeNav} onChange={setActiveNav} />
      <BottomDialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="A sheet for anything">
        <p className="dialog-copy">Keep the important actions close. This space is yours to shape.</p>
        <OneButton onClick={() => setDialogOpen(false)}>Sounds good</OneButton>
      </BottomDialog>
    </div>
  )
}

export default ShowcasePage
