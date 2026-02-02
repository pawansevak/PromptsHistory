"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Bot } from "lucide-react";

const tools = [
  { id: "claude", name: "Claude", description: "Anthropic's AI assistant", color: "bg-orange-500" },
  { id: "gpt", name: "GPT", description: "OpenAI's ChatGPT", color: "bg-green-500" },
  { id: "gemini", name: "Gemini", description: "Google's AI model", color: "bg-blue-500" },
];

export function ToolSelector() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-serif font-bold mb-4">Explore by Tool</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Deep dive into how each AI tool structures its prompts
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`${tool.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                    <CardTitle className="text-xl">{tool.name}</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground">{tool.description}</p>
                </CardHeader>
                <CardContent>
                  <Link href={`/tools/${tool.id}`}>
                    <Button variant="outline" className="w-full group">
                      View Analysis
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

