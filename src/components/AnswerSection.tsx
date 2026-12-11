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
    <section id="faq" className="mx-auto w-full max-w-6xl scroll-mt-20">
      <h2
        className="text-4xl tracking-tight"
        style={{ fontFamily: displayFont, fontWeight: 600, color: dark ? "#f4f7ff" : "#0033ad" }}
      >
        FAQ
      </h2>
      <Accordion type="single" collapsible className={`mt-6 border-t ${rule}`}>
        {PUBLIC_ANSWERS.map((item) => (
          <AccordionItem key={item.question} value={item.question} className={rule}>
            <AccordionTrigger
              className={`rounded-none py-5 text-base hover:no-underline ${question}`}
              style={{ fontFamily: bodyFont }}
            >
              {item.question}
            </AccordionTrigger>
            <AccordionContent
              className={`pb-6 text-sm leading-relaxed sm:text-[0.9375rem] sm:leading-7 ${answer}`}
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
