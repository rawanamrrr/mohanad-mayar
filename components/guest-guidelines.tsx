"use client"

import { motion } from "framer-motion"
import { useTranslation } from "@/lib/translations"
import { useLanguage } from "@/contexts/LanguageContext"
import { Ban } from "lucide-react"

export default function GuestGuidelines() {
  const t = useTranslation()
  const { isRTL } = useLanguage()

  return (
    <section className="py-16 px-4 bg-transparent">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header Section */}
        <motion.h2 
          className="font-elegant text-4xl md:text-5xl lg:text-6xl text-foreground mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {t('guestGuidelines')}
        </motion.h2>
        
        <motion.p 
          className="font-luxury text-lg md:text-xl text-muted-foreground mb-12 italic"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {t('guidelinesSubtitle')}
        </motion.p>

        {/* Guidelines Card */}
        <motion.div 
          className="relative bg-card/50 backdrop-blur-sm border-2 border-accent/20 rounded-[2rem] p-8 md:p-12 shadow-xl max-w-2xl mx-auto overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Subtle Decorative Background Icon */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
            <Ban size={300} strokeWidth={1} />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Warning Icon */}
            <motion.div 
              className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-8 border border-red-500/20"
              initial={{ rotate: -20, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6, type: "spring" }}
            >
              <Ban className="w-10 h-10 text-red-500" strokeWidth={2.5} />
            </motion.div>

            <h3 className="font-luxury text-2xl md:text-3xl text-foreground/80 mb-8 tracking-wide">
              {t('guidelinesTitle')}
            </h3>

            {/* Rule Items */}
            <div className="w-full space-y-4">
              <motion.div 
                className="flex items-center gap-4 bg-background/60 backdrop-blur-md p-6 rounded-2xl border border-accent/10 shadow-sm group hover:border-red-500/30 transition-colors"
                initial={{ x: isRTL ? 40 : -40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] flex-shrink-0" />
                <p className={`text-lg md:text-xl font-medium text-foreground/90 ${isRTL ? 'font-arabic' : ''}`}>
                  {t('noChildrenRule')}
                </p>
              </motion.div>

              {/* You can add more rules here in the future if needed */}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
