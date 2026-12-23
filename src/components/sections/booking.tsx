"use client";

import { useInView } from "framer-motion";
import * as m from "framer-motion/m";
import { useCallback, useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Video,
  CheckCircle,
  Shield,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Calendar,
  User,
  Mail,
  Phone,
} from "lucide-react";
import type { Booking } from "@/content/booking";
import { toDay } from "@/lib/zurich-time";

interface TimeSlot {
  start: string;
  end: string;
  time: string;
}

const WEEKDAYS = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const MONTHS = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

export function BookingSection({ booking }: { booking: Booking }) {
  const benefits = [
    {
      icon: Clock,
      ...booking.benefits.duration,
    },
    {
      icon: Video,
      ...booking.benefits.place,
    },
    {
      icon: CheckCircle,
      ...booking.benefits.open,
    },
    {
      icon: Shield,
      ...booking.benefits.private,
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form data
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    offer: "",
    message: "",
  });

  const slotsError = booking.errors.slots;
  const fetchAvailableSlots = useCallback(
    async (date: Date) => {
      setIsLoadingSlots(true);
      setError(null);
      setSelectedSlot(null);

      try {
        const response = await fetch(
          `/api/calendar/available-slots?date=${toDay(date)}`,
        );
        const data = await response.json();

        if (data.error) {
          setError(slotsError);
          setAvailableSlots([]);
        } else {
          setAvailableSlots(data.slots || []);
        }
      } catch {
        setError(slotsError);
        setAvailableSlots([]);
      } finally {
        setIsLoadingSlots(false);
      }
    },
    [slotsError],
  );

  // Fetch available slots when date is selected
  useEffect(() => {
    if (selectedDate) {
      fetchAvailableSlots(selectedDate);
    }
  }, [selectedDate, fetchAvailableSlots]);

  const handleBooking = async () => {
    if (
      !selectedSlot ||
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      (booking.form.company && !formData.company)
    ) {
      setError(booking.errors.required);
      return;
    }

    setIsBooking(true);
    setError(null);

    try {
      const response = await fetch("/api/calendar/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: booking.kind,
          company: formData.company,
          start: selectedSlot.start,
          end: selectedSlot.end,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          offer: formData.offer,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (data.error) {
        setError(booking.errors.booking);
      } else {
        setBookingSuccess(true);
      }
    } catch {
      setError(booking.errors.booking);
    } finally {
      setIsBooking(false);
    }
  };

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Add empty slots for days before the first day
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    // Add all days in the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const isDateDisabled = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Disable past dates
    if (date < today) return true;

    // Disable Sundays (0 = Sunday)
    if (date.getDay() === 0) return true;

    return false;
  };

  const isDateSelected = (date: Date) => {
    if (!selectedDate) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const prevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1),
    );
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1),
    );
  };

  const days = getDaysInMonth(currentMonth);

  if (bookingSuccess) {
    return (
      <section id="booking" className="py-24 bg-[#F3E8D7]" ref={ref}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <m.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <Card className="py-0 border border-[#E8DCC8] shadow-xl rounded-2xl">
              <CardContent className="p-12">
                <div className="w-20 h-20 mx-auto bg-[#2F3E4E] rounded-2xl flex items-center justify-center mb-6">
                  <CheckCircle size={40} className="text-white" />
                </div>
                <h2 className="font-headline text-3xl text-[#2D2D2D] mb-4">
                  {booking.success.title}
                </h2>
                <p className="text-[#5A5A5A] mb-6">
                  {booking.success.before} <strong>{formData.email}</strong>{" "}
                  {booking.success.after}
                </p>
                <p className="text-sm text-[#5A5A5A]">
                  {booking.success.phone}
                </p>
              </CardContent>
            </Card>
          </m.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-24 bg-[#F3E8D7]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#2F3E4E] font-semibold text-sm mb-4">
            {booking.overline}
          </span>
          <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl text-[#2D2D2D] mb-6">
            {booking.headline}
          </h2>
          {booking.lead && (
            <p className="mx-auto max-w-[65ch] text-body-lg text-muted">
              {booking.lead}
            </p>
          )}
        </m.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Benefits */}
          <m.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <m.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <Card className="py-0 border border-[#E8DCC8] shadow-md hover:shadow-lg transition-shadow bg-white rounded-xl">
                    <CardContent className="p-4 flex items-center space-x-4">
                      <div className="w-12 h-12 bg-[#2F3E4E] rounded-xl flex items-center justify-center flex-shrink-0">
                        <benefit.icon size={24} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#2D2D2D] text-sm">
                          {benefit.title}
                        </h4>
                        <p className="text-sm text-[#5A5A5A]">{benefit.text}</p>
                      </div>
                    </CardContent>
                  </Card>
                </m.div>
              ))}
            </div>

            {/* Additional Info */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-8 p-6 bg-white border border-[#E8DCC8] rounded-xl"
            >
              <h4 className="font-semibold text-[#2D2D2D] mb-3">
                {booking.agenda.title}
              </h4>
              <ul className="space-y-2 text-sm text-[#5A5A5A]">
                {booking.agenda.items.map((item) => (
                  <li key={item} className="flex items-start space-x-2">
                    <CheckCircle
                      size={16}
                      className="text-[#2F3E4E] mt-0.5 flex-shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          </m.div>

          {/* Calendar */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card className="py-0 border border-[#E8DCC8] shadow-xl overflow-hidden rounded-2xl">
              <CardContent className="p-6 md:p-8 bg-white">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Date Picker */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-[#2D2D2D]">
                        <Calendar size={18} className="inline mr-2" />
                        {booking.form.pickDate}
                      </h3>
                    </div>

                    {/* Month Navigation */}
                    <div className="flex items-center justify-between mb-4">
                      <button
                        onClick={prevMonth}
                        aria-label="Vorheriger Monat"
                        className="p-2 hover:bg-[#F3E8D7] rounded-lg transition-colors"
                      >
                        <ChevronLeft size={20} className="text-[#2F3E4E]" />
                      </button>
                      <span className="font-semibold text-[#2D2D2D]">
                        {MONTHS[currentMonth.getMonth()]}{" "}
                        {currentMonth.getFullYear()}
                      </span>
                      <button
                        onClick={nextMonth}
                        aria-label="Nächster Monat"
                        className="p-2 hover:bg-[#F3E8D7] rounded-lg transition-colors"
                      >
                        <ChevronRight size={20} className="text-[#2F3E4E]" />
                      </button>
                    </div>

                    {/* Weekday Headers */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {WEEKDAYS.map((day) => (
                        <div
                          key={day}
                          className="text-center text-xs font-medium text-[#5A5A5A] py-2"
                        >
                          {day}
                        </div>
                      ))}
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-1">
                      {days.map((date, index) => (
                        <div key={index} className="aspect-square">
                          {date && (
                            <button
                              onClick={() =>
                                !isDateDisabled(date) && setSelectedDate(date)
                              }
                              disabled={isDateDisabled(date)}
                              className={`w-full h-full flex items-center justify-center text-sm rounded-lg transition-all ${
                                isDateSelected(date)
                                  ? "bg-[#2F3E4E] text-white font-semibold"
                                  : isDateDisabled(date)
                                    ? "text-[#C4C4C4] cursor-not-allowed"
                                    : "text-[#2D2D2D] hover:bg-[#F3E8D7]"
                              }`}
                            >
                              {date.getDate()}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Time Slots & Form */}
                  <div>
                    {!selectedDate ? (
                      <div className="h-full flex items-center justify-center text-center p-8">
                        <div>
                          <Clock
                            size={48}
                            className="mx-auto text-[#E8DCC8] mb-4"
                          />
                          <p className="text-[#5A5A5A]">
                            {booking.form.pickDateFirst}
                          </p>
                        </div>
                      </div>
                    ) : isLoadingSlots ? (
                      <div className="h-full flex items-center justify-center">
                        <Loader2
                          size={32}
                          className="animate-spin text-[#2F3E4E]"
                        />
                      </div>
                    ) : !selectedSlot ? (
                      <div>
                        <h3 className="font-semibold text-[#2D2D2D] mb-4">
                          <Clock size={18} className="inline mr-2" />
                          Verfügbare Zeiten
                        </h3>

                        {availableSlots.length === 0 ? (
                          <p className="text-[#5A5A5A] text-center py-8">
                            {error ?? (
                              <>
                                {booking.form.noSlots}
                                <br />
                                {booking.form.otherDate}
                              </>
                            )}
                          </p>
                        ) : (
                          <div className="grid grid-cols-3 gap-2 max-h-[300px] overflow-y-auto">
                            {availableSlots.map((slot) => (
                              <button
                                key={slot.start}
                                onClick={() => setSelectedSlot(slot)}
                                className="p-2 text-sm border border-[#E8DCC8] rounded-lg hover:bg-[#2F3E4E] hover:text-white hover:border-[#2F3E4E] transition-all"
                              >
                                {slot.time}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold text-[#2D2D2D]">
                            {booking.form.contact}
                          </h3>
                          <button
                            onClick={() => setSelectedSlot(null)}
                            className="text-sm text-[#2F3E4E] hover:underline"
                          >
                            Zeit ändern
                          </button>
                        </div>

                        <div className="bg-[#F3E8D7] p-3 rounded-lg mb-4 text-sm">
                          <strong>
                            {selectedDate.toLocaleDateString("de-CH", {
                              weekday: "long",
                              day: "numeric",
                              month: "long",
                            })}
                          </strong>{" "}
                          um <strong>{selectedSlot.time} Uhr</strong>
                        </div>

                        <div className="space-y-3">
                          {booking.form.company && (
                            <div>
                              <label
                                htmlFor="booking-company"
                                className="mb-space-1 block text-small font-semibold text-text"
                              >
                                {booking.form.company} *
                              </label>
                              <input
                                id="booking-company"
                                type="text"
                                autoComplete="organization"
                                value={formData.company}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    company: e.target.value,
                                  })
                                }
                                className="min-h-touch w-full rounded-md border border-border px-space-2 text-small text-text focus-visible:outline-2 focus-visible:outline-focus"
                              />
                            </div>
                          )}
                          <div>
                            <label
                              htmlFor="booking-name"
                              className="block text-sm font-medium text-[#2D2D2D] mb-1"
                            >
                              <User size={14} className="inline mr-1" />
                              Name *
                            </label>
                            <input
                              id="booking-name"
                              type="text"
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  name: e.target.value,
                                })
                              }
                              placeholder={booking.form.namePlaceholder}
                              className="w-full p-2 rounded-lg border border-[#E8DCC8] focus:border-[#2F3E4E] focus:ring-1 focus:ring-[#2F3E4E] outline-none text-sm"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="booking-email"
                              className="block text-sm font-medium text-[#2D2D2D] mb-1"
                            >
                              <Mail size={14} className="inline mr-1" />
                              E-Mail *
                            </label>
                            <input
                              id="booking-email"
                              type="email"
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  email: e.target.value,
                                })
                              }
                              placeholder={booking.form.emailPlaceholder}
                              className="w-full p-2 rounded-lg border border-[#E8DCC8] focus:border-[#2F3E4E] focus:ring-1 focus:ring-[#2F3E4E] outline-none text-sm"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="booking-phone"
                              className="block text-sm font-medium text-[#2D2D2D] mb-1"
                            >
                              <Phone size={14} className="inline mr-1" />
                              Telefon *
                            </label>
                            <input
                              id="booking-phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  phone: e.target.value,
                                })
                              }
                              placeholder="079 123 45 67"
                              className="w-full p-2 rounded-lg border border-[#E8DCC8] focus:border-[#2F3E4E] focus:ring-1 focus:ring-[#2F3E4E] outline-none text-sm"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="booking-offer"
                              className="mb-space-1 block text-small font-semibold text-text"
                            >
                              {booking.form.offer}
                            </label>
                            <select
                              id="booking-offer"
                              value={formData.offer}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  offer: e.target.value,
                                })
                              }
                              className="min-h-touch w-full rounded-md border border-border bg-white px-space-2 text-small text-text focus-visible:outline-2 focus-visible:outline-focus"
                            >
                              <option value="">{booking.form.offerOpen}</option>
                              {booking.offerNames.map((name) => (
                                <option key={name}>{name}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="booking-message"
                              className="block text-sm font-medium text-[#2D2D2D] mb-1"
                            >
                              {booking.form.message}
                            </label>
                            <textarea
                              id="booking-message"
                              value={formData.message}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  message: e.target.value,
                                })
                              }
                              placeholder={booking.form.messagePlaceholder}
                              rows={2}
                              className="w-full p-2 rounded-lg border border-[#E8DCC8] focus:border-[#2F3E4E] focus:ring-1 focus:ring-[#2F3E4E] outline-none text-sm resize-none"
                            />
                          </div>

                          {error && (
                            <p className="text-red-500 text-sm">{error}</p>
                          )}

                          <Button
                            onClick={handleBooking}
                            disabled={isBooking}
                            className="w-full bg-[#2F3E4E] hover:bg-[#1A2530] text-white rounded-full"
                          >
                            {isBooking ? (
                              <>
                                <Loader2
                                  size={18}
                                  className="mr-2 animate-spin"
                                />
                                {booking.form.submitting}
                              </>
                            ) : (
                              booking.form.submit
                            )}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <p className="text-center text-sm text-[#5A5A5A] mt-4">
              {booking.phone}
            </p>
          </m.div>
        </div>
      </div>
    </section>
  );
}
