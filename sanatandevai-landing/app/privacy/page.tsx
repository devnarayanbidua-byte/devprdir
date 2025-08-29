"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Globe, ArrowLeft, ChevronDown, Shield, Lock, Eye, Trash2, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const translations = {
  en: {
    title: "Privacy Policy",
    subtitle: "How we protect your information",
    backHome: "← Back to Home",
    lastUpdated: "Last updated: January 2025",

    section1Title: "Information We Collect",
    section1Content: `When you use SanatanDevAi, we may collect:

• Conversation content: Messages you send during your interactions with CHETNA-MITRA
• Technical information: Browser type, device information, IP address (anonymized)
• Usage data: How you interact with the interface, language preferences, theme settings
• Optional information: Email address if you choose to provide it for contact purposes

We do not collect personal identifying information unless you explicitly provide it.`,

    section2Title: "How We Use Your Information",
    section2Content: `Your information is used to:

• Provide conversational responses through the GPT-powered system
• Improve the quality and relevance of responses over time
• Maintain conversation continuity during your session
• Support multiple languages and cultural contexts
• Ensure technical functionality and security

We never use your information for advertising, marketing, or selling to third parties.`,

    section3Title: "Data Storage and Security",
    section3Content: `• Conversations may be temporarily stored to provide continuity and improve responses
• All data is encrypted in transit and at rest
• We implement industry-standard security measures
• Access to conversation data is strictly limited and logged
• Data is stored on secure servers with regular security audits
• We do not share your data with third parties for commercial purposes`,

    section4Title: "Your Rights and Control",
    section4Content: `You have the right to:

• Request deletion of your conversation history at any time
• Access information about what data we have stored
• Opt out of data collection (though this may limit functionality)
• Use the service anonymously without providing personal information
• Change your language and privacy preferences at any time
• Contact us with questions about your data`,

    section5Title: "Third-Party Services",
    section5Content: `SanatanDevAi uses:

• OpenAI's GPT technology for generating responses
• Cloud hosting services for infrastructure
• Analytics tools for understanding usage patterns (anonymized)

These services have their own privacy policies. We ensure all third-party services meet our privacy standards.`,

    section6Title: "Important Disclaimers",
    section6Content: `• SanatanDevAi is not a substitute for professional medical, psychological, or legal advice
• In case of mental health emergencies, contact local emergency services immediately
• Conversations are with an AI system, not a human therapist or counselor
• We cannot guarantee the accuracy or appropriateness of all responses
• This service is not intended for users under 13 years of age`,

    section7Title: "Contact Us",
    section7Content: `For privacy-related questions or requests:

• Email: privacy@sanatandevai.com
• To request data deletion, simply contact us with your request
• We will respond to privacy inquiries within 30 days
• You can also use the feedback form on our website`,

    languages: {
      en: "English",
      hi: "हिन्दी",
      es: "Español",
      ta: "தமிழ்",
      fr: "Français",
    },
  },
  hi: {
    title: "गोपनीयता नीति",
    subtitle: "हम आपकी जानकारी की सुरक्षा कैसे करते हैं",
    backHome: "← होम पर वापस जाएं",
    lastUpdated: "अंतिम अपडेट: जनवरी 2025",

    section1Title: "हम जो जानकारी एकत्र करते हैं",
    section1Content: `जब आप SanatanDevAi का उपयोग करते हैं, तो हम एकत्र कर सकते हैं:

• वार्तालाप सामग्री: चेतना-मित्र के साथ आपकी बातचीत के दौरान भेजे गए संदेश
• तकनीकी जानकारी: ब्राउज़र प्रकार, डिवाइस जानकारी, IP पता (गुमनाम)
• उपयोग डेटा: आप इंटरफेस के साथ कैसे बातचीत करते हैं, भाषा प्राथमिकताएं, थीम सेटिंग्स
• वैकल्पिक जानकारी: यदि आप संपर्क उद्देश्यों के लिए प्रदान करना चुनते हैं तो ईमेल पता

हम व्यक्तिगत पहचान जानकारी एकत्र नहीं करते जब तक आप स्पष्ट रूप से इसे प्रदान नहीं करते।`,

    section2Title: "हम आपकी जानकारी का उपयोग कैसे करते हैं",
    section2Content: `आपकी जानकारी का उपयोग किया जाता है:

• GPT-संचालित प्रणाली के माध्यम से वार्तालाप प्रतिक्रियाएं प्रदान करने के लिए
• समय के साथ प्रतिक्रियाओं की गुणवत्ता और प्रासंगिकता में सुधार के लिए
• आपके सत्र के दौरान वार्तालाप निरंतरता बनाए रखने के लिए
• कई भाषाओं और सांस्कृतिक संदर्भों का समर्थन करने के लिए
• तकनीकी कार्यक्षमता और सुरक्षा सुनिश्चित करने के लिए

हम कभी भी आपकी जानकारी का उपयोग विज्ञापन, मार्केटिंग, या तीसरे पक्ष को बेचने के लिए नहीं करते।`,

    section3Title: "डेटा भंडारण और सुरक्षा",
    section3Content: `• निरंतरता प्रदान करने और प्रतिक्रियाओं में सुधार के लिए वार्तालाप अस्थायी रूप से संग्रहीत हो सकते हैं
• सभी डेटा ट्रांजिट और रेस्ट में एन्क्रिप्टेड है
• हम उद्योग-मानक सुरक्षा उपाय लागू करते हैं
• वार्तालाप डेटा तक पहुंच सख्ती से सीमित और लॉग की गई है
• डेटा नियमित सुरक्षा ऑडिट के साथ सुरक्षित सर्वर पर संग्रहीत है
• हम वाणिज्यिक उद्देश्यों के लिए आपका डेटा तीसरे पक्ष के साथ साझा नहीं करते`,

    section4Title: "आपके अधिकार और नियंत्रण",
    section4Content: `आपको अधिकार है:

• किसी भी समय अपने वार्तालाप इतिहास को हटाने का अनुरोध करने का
• हमारे पास संग्रहीत डेटा के बारे में जानकारी तक पहुंच का
• डेटा संग्रह से बाहर निकलने का (हालांकि यह कार्यक्षमता को सीमित कर सकता है)
• व्यक्तिगत जानकारी प्रदान किए बिना सेवा का गुमनाम उपयोग करने का
• किसी भी समय अपनी भाषा और गोपनीयता प्राथमिकताएं बदलने का
• अपने डेटा के बारे में प्रश्नों के साथ हमसे संपर्क करने का`,

    section5Title: "तृतीय-पक्ष सेवाएं",
    section5Content: `SanatanDevAi उपयोग करता है:

• प्रतिक्रियाएं उत्पन्न करने के लिए OpenAI की GPT तकनीक
• इन्फ्रास्ट्रक्चर के लिए क्लाउड होस्टिंग सेवाएं
• उपयोग पैटर्न को समझने के लिए एनालिटिक्स टूल्स (गुमनाम)

इन सेवाओं की अपनी गोपनीयता नीतियां हैं। हम सुनिश्चित करते हैं कि सभी तृतीय-पक्ष सेवाएं हमारे गोपनीयता मानकों को पूरा करती हैं।`,

    section6Title: "महत्वपूर्ण अस्वीकरण",
    section6Content: `• SanatanDevAi पेशेवर चिकित्सा, मनोवैज्ञानिक, या कानूनी सलाह का विकल्प नहीं है
• मानसिक स्वास्थ्य आपातकाल के मामले में, तुरंत स्थानीय आपातकालीन सेवाओं से संपर्क करें
• बातचीत एक AI प्रणाली के साथ है, मानव चिकित्सक या परामर्शदाता के साथ नहीं
• हम सभी प्रतिक्रियाओं की सटीकता या उपयुक्तता की गारंटी नहीं दे सकते
• यह सेवा 13 वर्ष से कम आयु के उपयोगकर्ताओं के लिए अभिप्रेत नहीं है`,

    section7Title: "हमसे संपर्क करें",
    section7Content: `गोपनीयता-संबंधी प्रश्नों या अनुरोधों के लिए:

• ईमेल: privacy@sanatandevai.com
• डेटा हटाने का अनुरोध करने के लिए, बस अपने अनुरोध के साथ हमसे संपर्क करें
• हम 30 दिनों के भीतर गोपनीयता पूछताछ का जवाब देंगे
• आप हमारी वेबसाइट पर फीडबैक फॉर्म का भी उपयोग कर सकते हैं`,

    languages: {
      en: "English",
      hi: "हिन्दी",
      es: "Español",
      ta: "தமிழ்",
      fr: "Français",
    },
  },
}

export default function PrivacyPage() {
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
          : "bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-800"
      }`}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/10 dark:bg-black/20 border-b border-white/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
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
                    className={currentLang === code ? "bg-blue-100 dark:bg-blue-900" : ""}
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
        <Link href="/" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          {t.backHome}
        </Link>

        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            {t.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">{t.subtitle}</p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">{t.lastUpdated}</p>
        </div>

        {/* Privacy Overview Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          <Card className="text-center">
            <CardContent className="p-4">
              <Shield className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <h3 className="font-semibold text-sm">Secure</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">End-to-end encryption</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <Lock className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <h3 className="font-semibold text-sm">Private</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">No data selling</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <Eye className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <h3 className="font-semibold text-sm">Transparent</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Clear policies</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <Trash2 className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <h3 className="font-semibold text-sm">Your Control</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Delete anytime</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-300 flex items-center gap-2">
              <Download className="h-6 w-6" />
              {t.section1Title}
            </h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed">{t.section1Content}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-300">{t.section2Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed">{t.section2Content}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-300">{t.section3Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed">{t.section3Content}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-300">{t.section4Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed">{t.section4Content}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-300">{t.section5Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed">{t.section5Content}</p>
            </div>
          </section>

          <section className="bg-red-50 dark:bg-red-900/20 p-6 rounded-lg border border-red-200 dark:border-red-800">
            <h2 className="text-2xl font-bold mb-4 text-red-800 dark:text-red-300">{t.section6Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed text-red-700 dark:text-red-200">{t.section6Content}</p>
            </div>
          </section>

          <section className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
            <h2 className="text-2xl font-bold mb-4 text-blue-800 dark:text-blue-300">{t.section7Title}</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="whitespace-pre-line leading-relaxed text-blue-700 dark:text-blue-200">
                {t.section7Content}
              </p>
            </div>
          </section>
        </div>

        <div className="mt-12 text-center">
          <Link href="/">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
            >
              Return to SanatanDevAi
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
