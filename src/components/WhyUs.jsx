import { Award, Dumbbell, CalendarCheck, Users } from 'lucide-react'

const items = [
  [Award, 'Experienced Trainers', 'Coaching on form, planning and progress.'],
  [Dumbbell, 'Modern Equipment', 'Racks, free weights, machines and cardio.'],
  [CalendarCheck, 'Flexible Membership', 'Three plans to match your goals and budget.'],
  [Users, 'Supportive Community', 'Train alongside people who cheer you on.'],
]

export default function WhyUs() {
  return (
    <section className="bg-volt py-20 text-black">
      <div className="wrap">
        <h2 className="h2">Why choose us?</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([Icon, title, text]) => (
            <div key={title}>
              <Icon size={38} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
              <p className="mt-1 text-black/75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
