"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Moon, Sun, Globe, ArrowLeft, ChevronDown, Send, Heart, MessageSquare, Star, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const translations = {
  en: {
    title: "Share Your Experience",
    subtitle: "Your feedback helps improve SanatanDevAi",
    backHome: "← Back to Home",

    introText:
      "We value your thoughts and experiences with CHETNA-MITRA. Your feedback helps us create a more meaningful and helpful conversational experience for everyone.",

    experienceLabel: "How was your experience with SanatanDevAi?",
    experiencePlaceholder: "Share your thoughts, feelings, or any specific moments that stood out to you...",

    improvementLabel: "What could we improve?",
    improvementPlaceholder: "Any suggestions for making the experience better?",

    contactLabel: "Would you like us to follow up with you?",
    emailLabel: "Email address (optional)",
    emailPlaceholder: "your.email@example.com",

    anonymousLabel: "Keep my feedback anonymous",

    categoryLabel: "What best describes your feedback?",
    categories: {
      gratitude: "Gratitude",
      suggestion: "Suggestion",
      concern: "Concern",
      question: "Question",
      praise: "Praise",
      technical: "Technical Issue",
    },

    submitButton: "Share Feedback",
    submittingButton: "Sending...",

    successTitle: "Thank you for your feedback",
    successMessage: "Your thoughts have been received and will help us improve the experience for everyone.",

    assuranceTitle: "Your Privacy Matters",
    assuranceText:
      "Your feedback is treated with respect and confidentiality. We do not use it for marketing or share it with third parties. Anonymous feedback cannot be traced back to you.",

    languages: {
      en: "English",
      hi: "हिन्दी",
      es: "Español",
      ta: "தமிழ்",
      fr: "Français",
    },
  },
  hi: {
    title: "अपना अनुभव साझा करें",
    subtitle: "आपकी प्रतिक्रिया SanatanDevAi को बेहतर बनाने में मदद करती है",
    backHome: "← होम पर वापस जाएं",

    introText:
      "हम चेतना-मित्र के साथ आपके विचारों और अनुभवों को महत्व देते हैं। आपकी प्रतिक्रिया हमें सभी के लिए एक अधिक अर्थपूर्ण और सहायक वार्तालाप अनुभव बनाने में मदद करती है।",

    experienceLabel: "SanatanDevAi के साथ आपका अनुभव कैसा था?",
    experiencePlaceholder: "अपने विचार, भावनाएं, या कोई विशिष्ट क्षण साझा करें जो आपके लिए महत्वपूर्ण था...",

    improvementLabel: "हम क्या सुधार सकते हैं?",
    improvementPlaceholder: "अनुभव को बेहतर बनाने के लिए कोई सुझाव?",

    contactLabel: "क्या आप चाहते हैं कि हम आपसे संपर्क करें?",
    emailLabel: "ईमेल पता (वैकल्पिक)",
    emailPlaceholder: "your.email@example.com",

    anonymousLabel: "मेरी प्रतिक्रिया को गुमनाम रखें",

    categoryLabel: "आपकी प्रतिक्रिया का सबसे अच्छा वर्णन क्या है?",
    categories: {
      gratitude: "कृतज्ञता",
      suggestion: "सुझाव",
      concern: "चिंता",
      question: "प्रश्न",
      praise: "प्रशंसा",
      technical: "तकनीकी समस्या",
    },

    submitButton: "प्रतिक्रिया साझा करें",
    submittingButton: "भेजा जा रहा है...",

    successTitle: "आपकी प्रतिक्रिया के लिए धन्यवाद",
    successMessage: "आपके विचार प्राप्त हो गए हैं और सभी के लिए अनुभव को बेहतर बनाने में मदद करेंगे।",

    assuranceTitle: "आपकी गोपनीयता महत्वपूर्ण है",
    assuranceText:
      "आपकी प्रतिक्रिया का सम्मान और गोपनीयता के साथ व्यवहार किया जाता है। हम इसका उपयोग मार्केटिंग के लिए नहीं करते या तीसरे पक्ष के साथ साझा नहीं करते। गुमनाम प्रतिक्रिया को आप तक वापस नहीं खोजा जा सकता।",

    languages: {
      en: "English",
      hi: "हिन्दी",
      es: "Español",
      ta: "தமிழ்",
      fr: "Français",
    },
  },
}

export default function FeedbackPage() {
  const [currentLang, setCurrentLang] = useState("en")
  const [theme, setTheme] = useState("light")
  const [mounted, setMounted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Form state
  const [experience, setExperience] = useState("")
  const [improvement, setImprovement] = useState("")
  const [wantsContact, setWantsContact] = useState(false)
  const [email, setEmail] = useState("")
  const [isAnonymous, setIsAnonymous] = useState(true)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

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

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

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

        {isSubmitted ? (
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="p-8">
              <CheckCircle className="h-16 w-16 mx-auto mb-4 text-green-600" />
              <h2 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-300">{t.successTitle}</h2>
              <p className="text-lg mb-6">{t.successMessage}</p>
              <Link href="/">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
                >
                  Return to SanatanDevAi
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Feedback Form
                  </CardTitle>
                  <p className="text-gray-600 dark:text-gray-400">{t.introText}</p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Experience */}
                    <div>
                      <Label htmlFor="experience" className="text-base font-medium">
                        {t.experienceLabel}
                      </Label>
                      <Textarea
                        id="experience"
                        placeholder={t.experiencePlaceholder}
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="mt-2 min-h-[120px]"
                        required
                      />
                    </div>

                    {/* Categories */}
                    <div>
                      <Label className="text-base font-medium">{t.categoryLabel}</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {Object.entries(t.categories).map(([key, label]) => (
                          <Badge
                            key={key}
                            variant={selectedCategories.includes(key) ? "default" : "outline"}
                            className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900"
                            onClick={() => handleCategoryToggle(key)}
                          >
                            {label}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Improvement */}
                    <div>
                      <Label htmlFor="improvement" className="text-base font-medium">
                        {t.improvementLabel}
                      </Label>
                      <Textarea
                        id="improvement"
                        placeholder={t.improvementPlaceholder}
                        value={improvement}
                        onChange={(e) => setImprovement(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    {/* Contact Preferences */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Switch id="contact" checked={wantsContact} onCheckedChange={setWantsContact} />
                        <Label htmlFor="contact">{t.contactLabel}</Label>
                      </div>

                      {wantsContact && (
                        <div>
                          <Label htmlFor="email">{t.emailLabel}</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder={t.emailPlaceholder}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1"
                          />
                        </div>
                      )}

                      <div className="flex items-center space-x-2">
                        <Switch id="anonymous" checked={isAnonymous} onCheckedChange={setIsAnonymous} />
                        <Label htmlFor="anonymous">{t.anonymousLabel}</Label>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting || !experience.trim()}
                      className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          {t.submittingButton}
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          {t.submitButton}
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    {t.assuranceTitle}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t.assuranceText}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    Quick Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <p className="font-medium">Be specific</p>
                    <p className="text-gray-600 dark:text-gray-400">
                      Detailed feedback helps us understand your experience better
                    </p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Share feelings</p>
                    <p className="text-gray-600 dark:text-gray-400">How did the conversation make you feel?</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Suggest improvements</p>
                    <p className="text-gray-600 dark:text-gray-400">What would make the experience better?</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
