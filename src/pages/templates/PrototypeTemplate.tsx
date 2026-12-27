import { FocusCard, OneButton } from '../../components/OneUI'
import { OneUILayout } from '../../layouts/OneUILayout'

export default function PrototypeTemplate() {
  return (
    <OneUILayout
      eyebrow="PROJECT TAJA  /  EXPERIMENT"
      title="Your next idea."
      description="A fresh canvas for a UI/UX experiment. Start with the shared page shell and components, then make it your own."
    >
      <FocusCard title="Start here" description="Replace this starter content with your prototype.">
        <OneButton>Explore the idea</OneButton>
      </FocusCard>
    </OneUILayout>
  )
}
