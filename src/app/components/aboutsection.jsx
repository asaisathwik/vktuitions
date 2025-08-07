export default function AboutSection() {
  return (
    <section id="about" className="py-16 px-6 md:px-12 bg-gray-50 text-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-emerald-600">About VK Home Tuitions</h2>
        <p className="mb-4 text-lg leading-relaxed">
          <strong>VK Academy & Home Tuitions</strong> is Hyderabad’s trusted home tuition service provider.
          We connect experienced tutors with students from Grades 1 to Engineering level for all subjects and boards.
        </p>

        <p className="mb-4 text-lg">
          Our mission is to make learning accessible and personalized for every student. Whether it’s a subject refresher,
          academic improvement, or competitive preparation — we’re here to help with verified and trained tutors.
        </p>

        <ul className="list-disc list-inside text-md mt-4 space-y-2">
          <li>Personalized one-on-one teaching</li>
          <li>Male & Female tutors available across Hyderabad</li>
          <li>Flexible timing – daily, weekly, or monthly basis</li>
          <li>Weekly exams and regular follow-ups</li>
          <li>Affordable pricing and free demo on request</li>
        </ul>
      </div>
    </section>
  );
}
