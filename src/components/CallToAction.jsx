import { photo } from '../data'
import { Photo } from './ui'

export default function CallToAction() {
  return (
    <section className="relative py-28 text-center">
      <Photo className="absolute inset-0" src={photo('1583454110551-21f2fa2afe61', 1600)} alt="" />
      <div className="absolute inset-0 bg-black/75" />
      <div className="wrap relative">
        <h2 className="h2 mx-auto max-w-3xl italic">Your transformation starts today.</h2>
        <p className="mx-auto mt-5 max-w-xl text-white/80">Stop waiting for the perfect moment. Take the first step towards a stronger, healthier you.</p>
        <a href="#membership" className="btn mt-8">JOIN FITNESS TODAY</a>
      </div>
    </section>
  )
}
