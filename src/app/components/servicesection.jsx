export default function ServicesSection() {
  return (
    <section id="services" className="py-16 px-6 md:px-12 bg-white text-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-emerald-600">Our Services</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">📘 Academic Tuitions</h3>
            <ul className="list-disc list-inside space-y-1 text-md">
              <li>Classes 1 to 10 – CBSE, ICSE, SSC, IB, IGCSE</li>
              <li>Intermediate – MPC, BiPC, MEC, CEC</li>
              <li>Diploma – EEE, CSE, CIVIL, MECH</li>
              <li>Engineering – All Branches</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">💡 Skill-Based Courses</h3>
            <ul className="list-disc list-inside space-y-1 text-md">
              <li>Spoken English</li>
              <li>Abacus</li>
              <li>Handwriting Improvement</li>
              <li>Drawing Classes</li>
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-semibold mb-2">🟫 Why Choose VK Home Tuitions?</h3>
          <ul className="grid md:grid-cols-2 gap-2 list-disc list-inside text-md">
            <li>Verified & Experienced Tutors</li>
            <li>Weekly Tests & Feedback</li>
            <li>Affordable Monthly Fees</li>
            <li>Flexible Schedules (Daily/Weekly)</li>
            <li>Male & Female Tutors Available</li>
            <li>Location-Based Matching</li>
            <li>Free Demo Class (on request)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
