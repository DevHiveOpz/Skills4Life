"use client";

import { AnimatePresence, useInView } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Textarea } from "@/components/ui/textarea";
import { BookingSection } from "@/components/sections/booking";
import { booking } from "@/content/booking";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Loader2,
  Sparkles,
  Heart,
  User,
  Users,
  Mail,
  Phone,
} from "lucide-react";
import Link from "next/link";
import {
  assessmentTexts,
  childResult,
  confidenceOptions,
  enjoysLearningOptions,
  homeworkHelpOptions,
  parentResult,
  subjectOptions,
  familyTalkOptions,
} from "@/content/assessment";

type UserType = "parent" | "child" | null;

interface FormData {
  userType: UserType;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  happyWithGrades: string;
  homeworkHelp: string;
  enjoysLearning: string;
  confidence: string;
  familyTalk: string;
  struggles: string[];
  feelings: string;
  goals: string;
}

export function AssessmentSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [datenschutzAccepted, setDatenschutzAccepted] = useState(false);
  // A direct link (/familien/eltern-check#booking) also shows the booking,
  // e.g. when Diego sends it to a parent
  const [directBooking, setDirectBooking] = useState(false);
  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#booking") setDirectBooking(true);
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);
  const [formData, setFormData] = useState<FormData>({
    userType: null,
    name: "",
    email: "",
    phone: "",
    subjects: [],
    happyWithGrades: "",
    homeworkHelp: "",
    enjoysLearning: "",
    confidence: "",
    familyTalk: "",
    struggles: [],
    feelings: "",
    goals: "",
  });

  const totalSteps = 11;

  // Parents read «Sie», children «du»
  const isParent = formData.userType !== "child";
  const texts = isParent ? assessmentTexts.parent : assessmentTexts.child;

  const updateFormData = (
    field: keyof FormData,
    value: string | string[] | UserType,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: "subjects" | "struggles", item: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter((i) => i !== item)
        : [...prev[field], item],
    }));
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isValidPhone = (phone: string) => {
    return phone.replace(/\s/g, "").length >= 10;
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.userType !== null;
      case 7:
        return formData.subjects.length > 0;
      case 3:
        return formData.happyWithGrades !== "";
      case 4:
        return formData.homeworkHelp !== "";
      case 5:
        return formData.enjoysLearning !== "";
      case 6:
        return formData.confidence !== "";
      case 2:
        return formData.familyTalk !== "";
      case 8:
        return formData.struggles.length > 0;
      case 9:
        return (
          formData.name.trim() !== "" &&
          isValidEmail(formData.email) &&
          isValidPhone(formData.phone)
        );
      case 10:
        return datenschutzAccepted;
      default:
        return true;
    }
  };

  const buildResult = () => {
    const { struggles, subjects } = formData;
    const list = subjects
      .map((id) => subjectOptions.find((s) => s.id === id)?.label || id)
      .join(", ");

    const paragraphs = isParent
      ? [
          parentResult.opening,
          formData.familyTalk === "tense" && parentResult.talkTense,
          formData.familyTalk === "silent" && parentResult.talkSilent,
          formData.familyTalk === "open" && parentResult.talkOpen,
          formData.confidence === "insecure" && parentResult.insecure,
          formData.homeworkHelp === "often" && parentResult.often,
          (struggles.includes("evening-stress") ||
            struggles.includes("relationship")) &&
            parentResult.conflict,
          struggles.includes("alone") && parentResult.alone,
          struggles.includes("teacher-role") && parentResult.teacherRole,
          struggles.includes("motivation") && parentResult.motivation,
          struggles.includes("fear") && parentResult.fear,
          parentResult.subjects(list),
          parentResult.closing,
        ]
      : [
          childResult.opening,
          formData.happyWithGrades === "no" && childResult.grades,
          formData.confidence === "insecure" && childResult.insecure,
          struggles.includes("dont-understand") && childResult.understanding,
          struggles.includes("no-motivation") && childResult.motivation,
          struggles.includes("overwhelmed") && childResult.overwhelmed,
          struggles.includes("parents-angry") && childResult.parents,
          struggles.includes("no-time") && childResult.time,
          struggles.includes("fear-tests") && childResult.exams,
          childResult.closing,
        ];

    return paragraphs.filter(Boolean).join("\n\n");
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    setSubmitFailed(false);

    // Send lead data to API
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userType: formData.userType,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subjects: formData.subjects,
          happyWithGrades: formData.happyWithGrades,
          homeworkHelp: formData.homeworkHelp,
          enjoysLearning: formData.enjoysLearning,
          confidence: formData.confidence,
          familyTalk: formData.familyTalk,
          struggles: formData.struggles,
          feelings: formData.feelings,
        }),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
    } catch (error) {
      // Stay on the form so the request is not lost and can be sent again
      console.error("Failed to send lead:", error);
      setSubmitFailed(true);
      setIsLoading(false);
      return;
    }

    setResult(buildResult());
    setStep(totalSteps);
    setIsLoading(false);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <div className="w-24 h-24 mx-auto bg-[#2F3E4E] rounded-2xl flex items-center justify-center mb-8">
              <Heart size={48} className="text-white" />
            </div>
            <h3 className="font-headline text-2xl md:text-3xl text-[#2D2D2D] mb-4">
              {assessmentTexts.introTitle}
            </h3>
            <p className="text-[#5A5A5A] mb-8 max-w-md mx-auto">
              {assessmentTexts.intro}
            </p>
            <p className="mb-space-5 flex items-center justify-center gap-space-2 text-left text-body font-bold text-text">
              <Icon icon={Users} className="text-primary" />
              {assessmentTexts.others}
            </p>
            <Button
              onClick={() => setStep(1)}
              size="lg"
              className="bg-[#2F3E4E] hover:bg-[#1A2530] text-white rounded-full px-8"
            >
              {assessmentTexts.start}
              <ArrowRight size={18} className="ml-2" />
            </Button>
          </m.div>
        );

      case 1:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h3 className="font-headline text-2xl text-[#2D2D2D] mb-2">
                {assessmentTexts.who}
              </h3>
              <p className="text-[#5A5A5A]">{assessmentTexts.whoHint}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => updateFormData("userType", "parent")}
                className={`p-8 text-center transition-all border-2 rounded-2xl ${
                  formData.userType === "parent"
                    ? "bg-[#2F3E4E] text-white border-[#2F3E4E]"
                    : "bg-white text-[#2D2D2D] border-[#E8DCC8] hover:border-[#2F3E4E]"
                }`}
              >
                <Users
                  size={48}
                  className={`mx-auto mb-4 ${formData.userType === "parent" ? "text-white" : "text-[#2F3E4E]"}`}
                />
                <span className="font-semibold text-lg block">
                  {assessmentTexts.parentLabel}
                </span>
                <span
                  className={`text-sm ${formData.userType === "parent" ? "text-white/80" : "text-[#5A5A5A]"}`}
                >
                  {assessmentTexts.parentHint}
                </span>
              </button>

              <button
                onClick={() => updateFormData("userType", "child")}
                className={`p-8 text-center transition-all border-2 rounded-2xl ${
                  formData.userType === "child"
                    ? "bg-[#2F3E4E] text-white border-[#2F3E4E]"
                    : "bg-white text-[#2D2D2D] border-[#E8DCC8] hover:border-[#2F3E4E]"
                }`}
              >
                <User
                  size={48}
                  className={`mx-auto mb-4 ${formData.userType === "child" ? "text-white" : "text-[#2F3E4E]"}`}
                />
                <span className="font-semibold text-lg block">
                  {assessmentTexts.childLabel}
                </span>
                <span
                  className={`text-sm ${formData.userType === "child" ? "text-white/80" : "text-[#5A5A5A]"}`}
                >
                  {assessmentTexts.childHint}
                </span>
              </button>
            </div>
          </m.div>
        );

      case 7:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-headline text-xl text-[#2D2D2D] mb-2">
                {texts.subjects}
              </h3>
              <p className="text-sm text-[#5A5A5A]">{texts.selectAll}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {subjectOptions.map((subject) => (
                <button
                  key={subject.id}
                  onClick={() => toggleArrayItem("subjects", subject.id)}
                  className={`p-4 text-left transition-all flex items-center space-x-3 border rounded-xl ${
                    formData.subjects.includes(subject.id)
                      ? "bg-[#2F3E4E] text-white border-[#2F3E4E]"
                      : "bg-white text-[#2D2D2D] border-[#E8DCC8] hover:border-[#2F3E4E]"
                  }`}
                >
                  <span className="font-medium">{subject.label}</span>
                </button>
              ))}
            </div>
          </m.div>
        );

      case 3:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-headline text-xl text-[#2D2D2D] mb-2">
                {texts.grades}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {texts.gradeOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => updateFormData("happyWithGrades", option.id)}
                  className={`p-4 text-left transition-all flex items-center space-x-3 border rounded-xl ${
                    formData.happyWithGrades === option.id
                      ? "bg-[#2F3E4E] text-white border-[#2F3E4E]"
                      : "bg-white text-[#2D2D2D] border-[#E8DCC8] hover:border-[#2F3E4E]"
                  }`}
                >
                  <span className="font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </m.div>
        );

      case 4:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-headline text-xl text-[#2D2D2D] mb-2">
                {texts.homework}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {homeworkHelpOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => updateFormData("homeworkHelp", option.id)}
                  className={`p-4 text-left transition-all flex items-center space-x-3 border rounded-xl ${
                    formData.homeworkHelp === option.id
                      ? "bg-[#2F3E4E] text-white border-[#2F3E4E]"
                      : "bg-white text-[#2D2D2D] border-[#E8DCC8] hover:border-[#2F3E4E]"
                  }`}
                >
                  <span className="font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </m.div>
        );

      case 5:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-headline text-xl text-[#2D2D2D] mb-2">
                {texts.learning}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {enjoysLearningOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => updateFormData("enjoysLearning", option.id)}
                  className={`p-4 text-left transition-all flex items-center space-x-3 border rounded-xl ${
                    formData.enjoysLearning === option.id
                      ? "bg-[#2F3E4E] text-white border-[#2F3E4E]"
                      : "bg-white text-[#2D2D2D] border-[#E8DCC8] hover:border-[#2F3E4E]"
                  }`}
                >
                  <span className="font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </m.div>
        );

      case 6:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-headline text-xl text-[#2D2D2D] mb-2">
                {texts.confidence}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {confidenceOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => updateFormData("confidence", option.id)}
                  className={`p-4 text-left transition-all flex items-center space-x-3 border rounded-xl ${
                    formData.confidence === option.id
                      ? "bg-[#2F3E4E] text-white border-[#2F3E4E]"
                      : "bg-white text-[#2D2D2D] border-[#E8DCC8] hover:border-[#2F3E4E]"
                  }`}
                >
                  <span className="font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </m.div>
        );

      case 2:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-headline text-xl text-[#2D2D2D] mb-2">
                {texts.familyTalk}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {familyTalkOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => updateFormData("familyTalk", option.id)}
                  className={`p-4 text-left transition-all flex items-center space-x-3 border rounded-xl ${
                    formData.familyTalk === option.id
                      ? "bg-[#2F3E4E] text-white border-[#2F3E4E]"
                      : "bg-white text-[#2D2D2D] border-[#E8DCC8] hover:border-[#2F3E4E]"
                  }`}
                >
                  <span className="font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </m.div>
        );

      case 8:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-headline text-xl text-[#2D2D2D] mb-2">
                {texts.struggles}
              </h3>
              <p className="text-sm text-[#5A5A5A]">{texts.strugglesHint}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {texts.struggleOptions.map((struggle) => (
                <button
                  key={struggle.id}
                  onClick={() => toggleArrayItem("struggles", struggle.id)}
                  className={`p-4 text-left transition-all flex items-center space-x-3 border rounded-xl ${
                    formData.struggles.includes(struggle.id)
                      ? "bg-[#2F3E4E] text-white border-[#2F3E4E]"
                      : "bg-white text-[#2D2D2D] border-[#E8DCC8] hover:border-[#2F3E4E]"
                  }`}
                >
                  <span className="font-medium text-sm">{struggle.label}</span>
                </button>
              ))}
            </div>
          </m.div>
        );

      case 9:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-headline text-xl text-[#2D2D2D] mb-2">
                {texts.contact}
              </h3>
              <p className="text-sm text-[#5A5A5A]">{texts.contactHint}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
                  <User size={14} className="inline mr-2" />
                  {texts.name}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateFormData("name", e.target.value)}
                  placeholder={texts.namePlaceholder}
                  className="w-full p-3 rounded-xl border border-[#E8DCC8] focus:border-[#2F3E4E] focus:ring-1 focus:ring-[#2F3E4E] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
                  <Mail size={14} className="inline mr-2" />
                  E-Mail Adresse *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  placeholder={assessmentTexts.emailPlaceholder}
                  className="w-full p-3 rounded-xl border border-[#E8DCC8] focus:border-[#2F3E4E] focus:ring-1 focus:ring-[#2F3E4E] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
                  <Phone size={14} className="inline mr-2" />
                  Telefonnummer *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  placeholder="079 123 45 67"
                  className="w-full p-3 rounded-xl border border-[#E8DCC8] focus:border-[#2F3E4E] focus:ring-1 focus:ring-[#2F3E4E] outline-none"
                />
              </div>

              <p className="text-xs text-[#5A5A5A] text-center pt-2">
                {texts.privacy}
              </p>
            </div>
          </m.div>
        );

      case 10:
        return (
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-headline text-xl text-[#2D2D2D] mb-2">
                {texts.message}
              </h3>
              <p className="text-sm text-[#5A5A5A]">{texts.messageHint}</p>
            </div>

            <Textarea
              value={formData.feelings}
              onChange={(e) => updateFormData("feelings", e.target.value)}
              placeholder={texts.messagePlaceholder}
              rows={5}
              className="rounded-xl border-[#E8DCC8] focus:border-[#2F3E4E] focus:ring-[#2F3E4E]"
            />

            {/* Datenschutz Einwilligung */}
            <div className="mt-6 p-4 bg-[#F9F5EF] rounded-xl border border-[#E8DCC8]">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={datenschutzAccepted}
                  onChange={(e) => setDatenschutzAccepted(e.target.checked)}
                  className="mt-1 h-5 w-5 rounded border-[#E8DCC8] text-[#2F3E4E] focus:ring-[#2F3E4E] shrink-0 accent-[#2F3E4E]"
                />
                <span className="text-sm text-[#5A5A5A] leading-relaxed">
                  Ich bin damit einverstanden, dass meine Angaben aus diesem
                  Formular (Name, E-Mail, Telefonnummer sowie die Antworten der
                  Standortbestimmung) zur Bearbeitung meiner Anfrage erhoben,
                  verarbeitet und per E-Mail an Skills4Life D. Mu&ntilde;iz Baez
                  übermittelt werden. Die Daten werden ausschliesslich zur
                  Kontaktaufnahme und individuellen Beratung verwendet und nicht
                  an Dritte weitergegeben. Ich kann diese Einwilligung jederzeit
                  per E-Mail an{" "}
                  <a
                    href="mailto:skills4life.learning@gmail.com"
                    className="text-[#2F3E4E] underline font-medium"
                  >
                    skills4life.learning@gmail.com
                  </a>{" "}
                  widerrufen. Es gilt die{" "}
                  <a
                    href="/datenschutz"
                    target="_blank"
                    className="text-[#2F3E4E] underline font-medium"
                  >
                    Datenschutzerklärung
                  </a>
                  . *
                </span>
              </label>
            </div>
          </m.div>
        );

      case totalSteps:
        return (
          <m.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 mx-auto bg-[#2F3E4E] rounded-2xl flex items-center justify-center mb-6">
              <CheckCircle size={40} className="text-white" />
            </div>
            <h3 className="font-headline text-2xl text-[#2D2D2D] mb-4">
              {texts.resultTitle}
            </h3>

            <div className="bg-[#F3E8D7] p-6 mb-8 text-left border border-[#E8DCC8] rounded-xl">
              <p className="text-[#2D2D2D] leading-relaxed whitespace-pre-line">
                {result}
              </p>
            </div>

            <div className="space-y-4">
              <Button
                asChild
                size="lg"
                className="w-full bg-[#2F3E4E] hover:bg-[#1A2530] text-white rounded-full"
              >
                <Link href="#booking">
                  {assessmentTexts.book}
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>

              <Button
                variant="outline"
                onClick={() => {
                  setStep(0);
                  setResult(null);
                  setDatenschutzAccepted(false);
                  setFormData({
                    userType: null,
                    name: "",
                    email: "",
                    phone: "",
                    subjects: [],
                    happyWithGrades: "",
                    homeworkHelp: "",
                    enjoysLearning: "",
                    confidence: "",
                    familyTalk: "",
                    struggles: [],
                    feelings: "",
                    goals: "",
                  });
                }}
                className="w-full border-[#2F3E4E] text-[#2F3E4E] hover:bg-[#2F3E4E] hover:text-white rounded-full"
              >
                {assessmentTexts.restart}
              </Button>
            </div>
          </m.div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <section id="standortbestimmung" className="py-24 bg-white" ref={ref}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block text-[#2F3E4E] font-semibold text-sm mb-4">
              {assessmentTexts.overline}
            </span>
            <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl text-[#2D2D2D] mb-6">
              {assessmentTexts.headline}
            </h2>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="py-0 border border-[#E8DCC8] shadow-xl overflow-hidden rounded-2xl">
              <CardContent className="p-8 md:p-12 bg-white">
                {/* Progress Bar */}
                {step > 0 && step < totalSteps && (
                  <div className="mb-8">
                    <div className="flex justify-between text-sm text-[#5A5A5A] mb-2">
                      <span>
                        Schritt {step} von {totalSteps - 1}
                      </span>
                      <span>
                        {Math.round((step / (totalSteps - 1)) * 100)}%
                      </span>
                    </div>
                    <div className="h-2 bg-[#EBE0D0] rounded-full overflow-hidden">
                      <m.div
                        className="h-full bg-[#2F3E4E] rounded-full"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(step / (totalSteps - 1)) * 100}%`,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                )}

                {/* Step Content */}
                <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>

                {submitFailed && (
                  <p role="alert" className="mt-space-5 text-body text-text">
                    {assessmentTexts.submitError}
                  </p>
                )}

                {/* Navigation Buttons */}
                {step > 0 && step < totalSteps && (
                  <div className="flex justify-between mt-8 pt-6 border-t border-[#E8DCC8]">
                    <Button
                      variant="ghost"
                      onClick={() => setStep((prev) => prev - 1)}
                      className="text-[#5A5A5A]"
                    >
                      <ArrowLeft size={18} className="mr-2" />
                      Zurück
                    </Button>

                    {step < totalSteps - 1 ? (
                      <Button
                        onClick={() => setStep((prev) => prev + 1)}
                        disabled={!canProceed()}
                        className="bg-[#2F3E4E] hover:bg-[#1A2530] text-white rounded-full px-6"
                      >
                        Weiter
                        <ArrowRight size={18} className="ml-2" />
                      </Button>
                    ) : (
                      <Button
                        onClick={handleSubmit}
                        disabled={isLoading || !canProceed()}
                        className="bg-[#2F3E4E] hover:bg-[#1A2530] text-white rounded-full px-6"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 size={18} className="mr-2 animate-spin" />
                            Einen Moment...
                          </>
                        ) : (
                          <>
                            {texts.submit}
                            <Sparkles size={18} className="ml-2" />
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </m.div>
        </div>
      </section>
      {/* Booking comes only after the result (Entscheid Diego, 21. Dezember
        2026) or with a direct link. It stays in the page while hidden. */}
      <div hidden={!result && !directBooking}>
        <BookingSection booking={booking} />
      </div>
    </>
  );
}
