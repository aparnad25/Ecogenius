import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Construction } from "lucide-react";

export default function Community() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Community Exchange Hub</h1>
        <p className="text-xl text-gray-600">
          Give away items, share costs, and build a stronger community.
        </p>
      </div>
      <Card className="shadow-xl bg-amber-50 border-amber-200">
        <CardHeader>
          <CardTitle className="flex items-center justify-center space-x-3 text-amber-800">
            <Construction className="w-8 h-8" />
            <span className="text-2xl">Feature Coming Soon!</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center text-amber-700 pt-4">
          <p>
            We are working hard to bring you a platform to connect with your neighbours.
            Soon you'll be able to post items for giveaways or find people to share disposal costs with.
          </p>
          <p className="font-semibold mt-4">Stay tuned!</p>
        </CardContent>
      </Card>
    </div>
  );
}