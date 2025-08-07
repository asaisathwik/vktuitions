export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative h-[100vh] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: "url('/bgHero.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0  bg-opacity-60 z-0"></div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
          Personalized Home & Online Tuitions
        </h1>
        <p className="text-lg md:text-xl mb-6">
          For LKG to 12th Class – All Subjects & Boards. Trusted Tutors at Your Doorstep.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://forms.gle/YOUR_GOOGLE_FORM_LINK"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded transition"
          >
            Register Now
          </a>
          <a
            href="tel:+919999999999"
            className="border border-white hover:bg-white hover:text-black px-6 py-3 rounded transition"
          >
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
