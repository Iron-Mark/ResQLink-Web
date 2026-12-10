import { PUBLIC_ANSWERS } from "../content/discoverability";

export function AnswerSection() {
  return (
    <section
      id="answers"
      className="py-32 bg-[#0a0a08] relative"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl md:text-6xl font-bold text-[#fefdf5] mb-6 tracking-tight text-center">
          Answers
        </h2>
        <p className="text-xl text-[#e0eaff]/70 max-w-3xl mx-auto mb-12 text-center leading-relaxed">
          {PUBLIC_ANSWERS[0].answer}
        </p>
        <div className="space-y-6">
          {PUBLIC_ANSWERS.map((item) => (
            <article
              key={item.question}
              className="p-6 bg-[#e0eaff]/5 border border-[#e0eaff]/20 rounded-xl"
            >
              <h3 className="text-xl font-semibold text-[#fefdf5] mb-3">
                {item.question}
              </h3>
              <p className="text-[#e0eaff]/80 leading-relaxed">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
