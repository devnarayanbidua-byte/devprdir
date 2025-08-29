"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Globe, ArrowLeft, ChevronDown, Mail, MessageCircle, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

const translations = {
  en: {
    title: "Contact Us",
    subtitle: "Get in touch with the SanatanDevAi team",
    backHome: "← Back to Home",

    generalTitle: "General Inquiries",
    generalEmail: "hello@sanatandevai.com",
    generalDesc: "For general questions about SanatanDevAi and CHETNA-MITRA",

    supportTitle: "Technical Support",
    supportEmail: "support@sanatandevai.com",
    supportDesc: "For technical issues, bugs, or platform-related questions",

    privacyTitle: "Privacy & Data",
    privacyEmail: "privacy@sanatandevai.com",
    privacyDesc: "For privacy concerns, data deletion requests, or policy questions",

    businessTitle: "Business & Partnerships",
    businessEmail: "business@sanatandevai.com",
    businessDesc: "For collaboration opportunities and business inquiries",

    responseTime: "Response Time",
    responseDesc: "We typically respond within 24-48 hours during business days",

    alternativeTitle: "Alternative Ways to Reach Us",
    feedbackLink: "Use our feedback form for user experience feedback",
    aboutLink: "Learn more about our mission and technology",

    languages: {
      en: "English",
      hi: "हिन्दी",
      es: "Español",
      ta: "தமிழ்",
      fr: "Français",
    },
  },
  hi: {
    title: "हमसे संपर्क करें",
    subtitle: "SanatanDevAi टीम से संपर्क करें",
    backHome: "← होम पर वापस जाएं",

    generalTitle: "सामान्य पूछताछ",
    generalEmail: "hello@sanatandevai.com",
    generalDesc: "SanatanDevAi और चेतना-मित्र के बारे में सामान्य प्रश्नों के लिए",

    supportTitle: "तकनीकी सहायता",
    supportEmail: "support@sanatandevai.com",
    supportDesc: "तकनीकी समस्याओं, बग्स, या प्लेटफॉर्म-संबंधी प्रश्नों के लिए",

    privacyTitle: "गोपनीयता और डेटा",
    privacyEmail: "privacy@sanatandevai.com",
    privacyDesc: "गोपनीयता चिंताओं, डेटा हटाने के अनुरोध, या नीति प्रश्नों के लिए",

    businessTitle: "व्यापार और साझेदारी",
    businessEmail: "business@sanatandevai.com",
    businessDesc: "सहयोग के अवसरों और व्यापारिक पूछताछ के लिए",

    responseTime: "प्रतिक्रिया समय",
    responseDesc: "हम आमतौर पर व्यापारिक दिनों में 24-48 घंटों के भीतर जवाब देते हैं",

    alternativeTitle: "हमसे संपर्क करने के वैकल्पिक तरीके",
    feedbackLink: "उपयोगकर्ता अनुभव प्रतिक्रिया के लिए हमारे फीडबैक फॉर्म का उपयोग करें",
    aboutLink: "हमारे मिशन और तकनीक के बारे में और जानें",

    languages: {
      en: "English",
      hi: "हिन्दी",
      es: "Español",
      ta: "தமிழ்",
      fr: "Français",
    },
  },
}

export default function ContactPage() {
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
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* General Inquiries */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Mail className="h-6 w-6 text-blue-600" />
                {t.generalTitle}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 mb-3">{t.generalDesc}</p>
              <a
                href={`mailto:${t.generalEmail}`}
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                {t.generalEmail}
              </a>
            </CardContent>
          </Card>

          {/* Technical Support */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <MessageCircle className="h-6 w-6 text-green-600" />
                {t.supportTitle}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 mb-3">{t.supportDesc}</p>
              <a
                href={`mailto:${t.supportEmail}`}
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                {t.supportEmail}
              </a>
            </CardContent>
          </Card>

          {/* Privacy & Data */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <MapPin className="h-6 w-6 text-purple-600" />
                {t.privacyTitle}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 mb-3">{t.privacyDesc}</p>
              <a
                href={`mailto:${t.privacyEmail}`}
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                {t.privacyEmail}
              </a>
            </CardContent>
          </Card>

          {/* Business & Partnerships */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Phone className="h-6 w-6 text-orange-600" />
                {t.businessTitle}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 mb-3">{t.businessDesc}</p>
              <a
                href={`mailto:${t.businessEmail}`}
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                {t.businessEmail}
              </a>
            </CardContent>
          </Card>
        </div>

        {/* Response Time */}
        <Card className="mb-8 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-semibold mb-2 text-blue-800 dark:text-blue-300">{t.responseTime}</h3>
            <p className="text-blue-700 dark:text-blue-200">{t.responseDesc}</p>
          </CardContent>
        </Card>

        {/* Alternative Ways */}
        <Card>
          <CardHeader>
            <CardTitle>{t.alternativeTitle}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Link href="/feedback" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                {t.feedbackLink}
              </Link>
            </div>
            <div>
              <Link href="/about" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                {t.aboutLink}
              </Link>
            </div>
          </CardContent>
        </Card>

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
