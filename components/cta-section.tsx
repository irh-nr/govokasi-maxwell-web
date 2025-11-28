export default function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-balance">
          Start Your Corporate Journey Now
        </h2>

        <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto text-balance">
          Join thousands of young professionals who have transformed their careers through expert mentorship and
          structured development
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-10 py-4 bg-white text-primary rounded-full font-semibold text-lg hover:bg-gray-100 transition w-full sm:w-auto">
            Apply Now
          </button>
          <button className="px-10 py-4 border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white/10 transition w-full sm:w-auto">
            Schedule Consultation
          </button>
        </div>

        <p className="mt-8 text-sm opacity-75">Limited spots available. Applications close in 30 days.</p>
      </div>
    </section>
  )
}
