import { PUBLIC_ANSWERS } from "../content/discoverability";
import { usePageTheme } from "../context/PageTheme";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { bodyFont, displayFont } from "./landing/frame";

export function AnswerSection() {
  const { dark } = usePageTheme();
  const rule = dark ? "border-[#2a3348]" : "border-[#d5deea]";
  const question = dark ? "text-[#f6f7f9]" : "text-[#1a1814]";
  const answer = dark ? "text-[#c5d0e4]" : "text-[#5c574e]";

  return (
    <section id="answers" className="mx-auto mt-16 w-full max-w-6xl">
      <h2
        className="text-4xl tracking-tight"
        style={{ fontFamily: displayFont, fontWeight: 600, color: dark ? "#f4f7ff" : "#0033ad" }}
      >
        Answers
      </h2>
      <Accordion type="single" collapsible className={`mt-8 border-t ${rule}`}>
        {PUBLIC_ANSWERS.map((item) => (
          <AccordionItem key={item.question} value={item.question} className={rule}>
            <AccordionTrigger
              className={`py-5 text-base hover:no-underline ${question}`}
              style={{ fontFamily: bodyFont }}
            >
              {item.question}
            </AccordionTrigger>
            <AccordionContent
              className={`pb-5 text-sm leading-relaxed ${answer}`}
              style={{ fontFamily: bodyFont }}
            >
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
