"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ThemeCardProps {
  id: string;
  name: string;
  description: string;
  exampleCount: number;
}

export function ThemeCard({ id, name, description, exampleCount }: ThemeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/themes/${id}`}>
        <Card className="h-full hover:shadow-lg transition-shadow group cursor-pointer">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">{name}</CardTitle>
                </div>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {exampleCount} example{exampleCount !== 1 ? "s" : ""}
              </span>
              <Button variant="ghost" size="sm" className="h-8">
                Explore
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

