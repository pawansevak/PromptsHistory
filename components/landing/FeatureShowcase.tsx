"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, GitCompare, Lightbulb, Code } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Real Prompt Examples",
    description: "See actual system prompts from Claude, GPT, and Gemini with highlighted sections",
  },
  {
    icon: GitCompare,
    title: "Theme Comparisons",
    description: "Compare how different tools approach the same challenges side-by-side",
  },
  {
    icon: Lightbulb,
    title: "Key Learnings",
    description: "Extract best practices and insights from each tool's approach",
  },
  {
    icon: Code,
    title: "Practical Insights",
    description: "Learn actionable techniques you can apply to your own prompts",
  },
];

export function FeatureShowcase() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-serif font-bold mb-4">What You&apos;ll Learn</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to understand how AI prompts are designed
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
