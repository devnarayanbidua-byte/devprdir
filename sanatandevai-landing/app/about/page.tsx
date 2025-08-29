"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Globe, ArrowLeft, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

const translations = {
  en: {
    title: "About SanatanDevAi",
    subtitle: "Understanding CHETNA-MITRA",
    backHome: "← Back to Home",
    section1Title: "What is SanatanDevAi?",
    section1Content: `SanatanDevAi is a philosophical guidance system built on GPT technology, designed with a specific mission: to guide people toward right thinking (सही तर्क), teach fundamental life principles (जीवन के मूल सिद्धांत), encourage deep self-reflection (आत्मचिंतन), and help individuals understand life's deeper truths correctly.

Unlike typical AI assistants, CHETNA-MITRA serves as a conscious guide for wisdom seekers, philosophy students, and anyone seeking to understand life's fundamental questions with clarity and depth.`,

    section2Title: "Technical Foundation",
    section2Content: `• Built on GPT technology for natural language processing
• Multilingual support with automatic language detection
• Context-aware responses that adapt to user emotional states
• Privacy-focused design with optional conversation storage
• Responsive web interface optimized for all devices
• Real-time conversation capabilities`,

    section3Title: "Purpose and Vision",
    section3Content: `Our mission is rooted in ancient wisdom traditions while using modern technology:

• Guide logical and rational thinking processes
• Teach timeless life principles and dharmic values  
• Encourage deep self-reflection and introspection
• Help people understand their true nature and purpose
• Provide philosophical frameworks for life's challenges
• Foster wisdom-based decision making
• Support the journey from confusion to clarity
• Bridge ancient wisdom with contemporary understanding`,

    section4Title: "Who Can Benefit",
    section4Content: `SanatanDevAi is designed for sincere seekers of wisdom and understanding:

• Students of philosophy and life wisdom
• Individuals seeking clarity in their thinking
• People questioning life's deeper meanings
• Those wanting to develop better judgment
• Seekers of self-knowledge and truth
• Anyone committed to personal growth through understanding
• Individuals facing life transitions requiring wisdom
• People seeking to align their actions with higher principles`,

    section5Title: "Limitations and Disclaimers",
    section5Content: `Important considerations when using SanatanDevAi:

• This is an AI system, not a replacement for professional therapy or medical advice
• Responses are generated based on training data and may not always be perfect
• For mental health crises, please contact emergency services or professional help
• The system cannot provide medical, legal, or financial advice
• Conversations may be stored to improve the service (with user consent)
• Results may vary based on individual needs and circumstances`,

    languages: {
      en: "English",
      hi: "हिन्दी",
      es: "Español",
      ta: "தமிழ்",
      fr: "Français",
    },
  },
  hi: {
    title: "SanatanDevAi के बारे में",
    subtitle: "चेतना-मित्र को समझना",
    backHome: "← होम पर वापस जाएं",
    section1Title: "SanatanDevAi क्या है?",
    section1Content: `SanatanDevAi एक उन्नत वार्तालाप AI प्रणाली है जो GPT (जेनेरेटिव प्री-ट्रेन्ड ट्रांसफॉर्मर) तकनीक पर आधारित है। यह प्रणाली भावनात्मक कल्याण, आध्यात्मिक अन्वेषण, और व्यक्तिगत विकास के लिए सहायता चाहने वाले व्यक्तियों को सहानुभूतिपूर्ण, सांस्कृतिक रूप से संवेदनशील मार्गदर्शन प्रदान करने के लिए डिज़ाइन की गई है।

इंटरफेस चेतना-मित्र के माध्यम से व्यक्त किया जाता है, जो वार्तालाप व्यक्तित्व के रूप में कार्य करता है।`,

    section2Title: "तकनीकी आधार",
    section2Content: `• प्राकृतिक भाषा प्रसंस्करण के लिए GPT तकनीक पर आधारित
• स्वचालित भाषा पहचान के साथ बहुभाषी समर्थन
• उपयोगकर्ता की भावनात्मक स्थितियों के अनुकूल संदर्भ-जागरूक प्रतिक्रियाएं
• वैकल्पिक वार्तालाप भंडारण के साथ गोपनीयता-केंद्रित डिज़ाइन
• सभी उपकरणों के लिए अनुकूलित उत्तरदायी वेब इंटरफेस
• वास्तविक समय वार्तालाप क्षमताएं`,

    section3Title: "उद्देश्य और दृष्टि",
    section3Content: `SanatanDevAi को उन्नत AI तकनीक और अर्थपूर्ण मानवीय संबंध के बीच की खाई को पाटने के लिए विकसित किया गया था। प्रणाली का उद्देश्य है:

• सुलभ मानसिक स्वास्थ्य और कल्याण सहायता प्रदान करना
• विविध पृष्ठभूमि में सांस्कृतिक रूप से संवेदनशील मार्गदर्शन प्रदान करना
• व्यक्तिगत अन्वेषण के लिए निर्णय-मुक्त स्थान बनाना
• कई भाषाओं और सांस्कृतिक संदर्भों में उपयोगकर्ताओं का समर्थन करना
• जीवन के गहरे प्रश्नों के बारे में अर्थपूर्ण बातचीत की सुविधा प्रदान करना`,

    section4Title: "कौन लाभ उठा सकता है",
    section4Content: `SanatanDevAi विचारशील बातचीत और मार्गदर्शन चाहने वाले किसी भी व्यक्ति के लिए डिज़ाइन किया गया है:

• भावनात्मक चुनौतियों को संसाधित करने वाले व्यक्ति
• पहचान और उद्देश्य के प्रश्नों की खोज करने वाले लोग
• सचेतता और ध्यान मार्गदर्शन चाहने वाले
• अपनी मातृभाषा में सहायता चाहने वाले उपयोगकर्ता
• चिंतन के लिए गैर-निर्णयात्मक स्थान की तलाश करने वाले
• व्यक्तिगत विकास और आत्म-खोज में रुचि रखने वाले व्यक्ति`,

    section5Title: "सीमाएं और अस्वीकरण",
    section5Content: `SanatanDevAi का उपयोग करते समय महत्वपूर्ण विचार:

• यह एक AI प्रणाली है, पेशेवर चिकित्सा या चिकित्सा सलाह का विकल्प नहीं
• प्रतिक्रियाएं प्रशिक्षण डेटा के आधार पर उत्पन्न होती हैं और हमेशा सही नहीं हो सकतीं
• मानसिक स्वास्थ्य संकट के लिए, कृपया आपातकालीन सेवाओं या पेशेवर सहायता से संपर्क करें
• प्रणाली चिकित्सा, कानूनी, या वित्तीय सलाह प्रदान नहीं कर सकती
• सेवा में सुधार के लिए बातचीत संग्रहीत की जा सकती है (उपयोगकर्ता की सहमति के साथ)
• व्यक्तिगत आवश्यकताओं और परिस्थितियों के आधार पर परिणाम भिन्न हो सकते हैं`,

    languages: {
      en: "English",
      hi: "हिन्दी",
      es: "Español",
      ta: "தமிழ்",
      fr: "Français",
    },
  },
}

export default function AboutPage() {
  const [currentLang, setCurrentLang] = useState("en")
  const [theme, setTheme] = useState("light")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedLang = localStorage.getItem("sanatandevai-lang") || "en"
    const savedTheme = localStorage.getItem("sanatandevai-theme") || "light"
    setCurrentLang(savedLang)
    setTheme(savedTheme)
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("sanatandevai-lang", currentLang)
      localStorage.setItem("sanatandevai-theme", theme)

      if (theme === "dark") {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    }
  }, [currentLang, theme, mounted])

  const t = translations[currentLang as keyof typeof translations] || translations.en

  if (!mounted) {
    return <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50" />
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-gray-100"
          : "bg-gradient-to-br from-orange-50 via-white to-yellow-50 text-gray-800"
      }`}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/10 dark:bg-black/20 border-b border-white/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent"
          >
            SanatanDevAi
          </Link>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Globe className="h-4 w-4" />
                  {t.languages[currentLang as keyof typeof t.languages]}
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {Object.entries(t.languages).map(([code, name]) => (
                  <DropdownMenuItem
                    key={code}
                    onClick={() => setCurrentLang(code)}
                    className={currentLang === code ? "bg-orange-100 dark:bg-orange-900" : ""}
                  >
                    {name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="p-2"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/" className="inline-flex items-center text-orange-600 dark:text-orange-400 hover:underline mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          {t.backHome}
        </Link>

        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
            {t.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">{t.subtitle}</p>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-orange-700 dark:text-orange-300">{t.section1Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed">{t.section1Content}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-orange-700 dark:text-orange-300">{t.section2Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed">{t.section2Content}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-orange-700 dark:text-orange-300">{t.section3Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed">{t.section3Content}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-orange-700 dark:text-orange-300">{t.section4Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed">{t.section4Content}</p>
            </div>
          </section>

          <section className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <h2 className="text-2xl font-bold mb-4 text-yellow-800 dark:text-yellow-300">{t.section5Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed text-yellow-700 dark:text-yellow-200">
                {t.section5Content}
              </p>
            </div>
          </section>
        </div>

        <div className="mt-12 text-center">
          <Link href="/">
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white"
            >
              Start Your Conversation
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
