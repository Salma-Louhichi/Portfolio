import FAQBentoGrid from "@components/FAQBentoGrid";
import { QAPageHeading } from "@components/QAPageHeading";
import { cookies } from "next/headers";
import { pageTitles, validateLang } from "@/utils/titleTranslations";

export const generateMetadata = async () => {
  const cookieStore = await cookies();
  const lang = validateLang(cookieStore.get("lang")?.value);
  return {
    title: `${pageTitles.qa[lang]} | Salma Louhichi`,
  };
};

export default function FrequentlyAskedQuestions() {
  return (
    <div className="flex flex-col items-center w-full font-poppins text-foreground transition-all duration-200">
      <div className="pt-5 w-full px-4 md:px-0">
        <QAPageHeading />
      </div>
      <div className="w-full px-4 md:px-0 mt-8 pb-12">
        <FAQBentoGrid />
      </div>
    </div>
  );
}
