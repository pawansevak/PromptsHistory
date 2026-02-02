"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
          >
            <BookOpen className="h-4 w-4" />
            Learn from the prompts that power AI
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-6">
            PromptsHistoryBook
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Analyze themes across AI tool prompts. Learn from real examples from Claude, GPT, and Gemini 
            to understand best practices in prompt engineering.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/themes">
              <Button size="lg" className="group">
                Explore Themes
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/tools/claude">
              <Button size="lg" variant="outline">
                Browse Tools
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
