
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, AlertOctagon, DollarSign, Trash2, Users, Camera, Search } from 'lucide-react';

const stats = [
  {
    icon: <AlertOctagon className="w-8 h-8 text-red-500" />,
    value: "72% rise",
    label: "in illegal dumping in Melbourne's north (2024)."
  },
  {
    icon: <DollarSign className="w-8 h-8 text-green-500" />,
    value: "Up to $800",
    label: "average cost of private bulky waste removal."
  },
  {
    icon: <Trash2 className="w-8 h-8 text-amber-500" />,
    value: "40,000+ tonnes",
    label: "of reusable goods sent to landfill each year."
  },
  {
    icon: <Users className="w-8 h-8 text-blue-500" />,
    value: "68% of newcomers",
    label: "said they'd use a cost-sharing or donation feature."
  }
];

const features = [
  {
    icon: <Camera className="w-10 h-10 text-emerald-600" />,
    title: "AI Lens",
    description: "Get instant disposal advice by snapping a photo of any item.",
    buttonText: "Try the AI Lens",
    link: createPageUrl("ScanItem")
  },
  {
    icon: <Search className="w-10 h-10 text-emerald-600" />,
    title: "Search Guide",
    description: "Quickly find the right bin or disposal method for thousands of items.",
    buttonText: "Open the Guide",
    link: createPageUrl("SearchGuide")
  },
  {
    icon: <Users className="w-10 h-10 text-emerald-600" />,
    title: "Community Exchange",
    description: "Give away unwanted items or share removal costs with your neighbours.",
    buttonText: "Explore Community",
    link: createPageUrl("Community")
  }
];

export default function Dashboard() {
  return (
    <div className="bg-stone-50 text-gray-800">
      {/* 1. Hero Section */}
      <section className="text-center py-20 px-4 bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Welcome to EcoGenius
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Helping Melbourne residents dispose smarter, save money, and build stronger communities.
        </p>
        <Link to={createPageUrl("ScanItem")}>
          <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-lg font-semibold px-8 py-6">
            Try EcoGenius AI Lens
          </Button>
        </Link>
      </section>

      {/* 2. Key Statistics Section */}
      <section id="impact" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Melbourne’s Growing Waste Challenge</h2>
            <p className="text-gray-600 mt-2">The problem we are committed to solving.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="flex flex-col items-center gap-4">
                  {stat.icon}
                  <p className="text-2xl font-bold text-emerald-700">{stat.value}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* 3. Call-to-Action / Features Section */}
      <section id="features" className="py-16 px-4 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">How EcoGenius Helps</h2>
            <p className="text-gray-600 mt-2">Our tools are designed for sustainable, practical, everyday choices.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <CardContent className="flex flex-col items-center flex-grow">
                  {feature.icon}
                  <h3 className="text-2xl font-semibold my-4">{feature.title}</h3>
                  <p className="text-gray-600 mb-6 flex-grow">{feature.description}</p>
                  <Link to={feature.link} className="w-full mt-auto">
                    <Button variant="outline" className="w-full border-emerald-600 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700">
                      {feature.buttonText}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Us Section */}
      <section id="about" className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-lg">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Our Mission</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              EcoGenius is a digital platform designed to address one of Melbourne’s growing urban challenges: the affordable and responsible disposal of bulky and unwanted household items. Many newcomers, especially migrants and young renters, face unclear local rules, unexpectedly high removal costs, and the risk of fines. As a result, thousands of reusable items end up in landfill each year.
            </p>
            <p>
              Our solution combines AI-powered item recognition with a community-driven exchange hub. Residents can upload or snap photos of items to receive instant disposal guidance, post unwanted goods for free pickup, share disposal costs with neighbours, and access council-specific collection information through an interactive map.
            </p>
            <p>
              Developed by Group 12 – ChaiStix (FIT5120), EcoGenius aims to reduce illegal dumping, lower financial stress for newcomers, and build stronger community support networks while promoting sustainable, practical everyday choices.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Footer Section */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p className="font-semibold">Developed by Group 12 – ChaiStix, FIT5120</p>
          <p className="text-sm mt-2">
            Disclaimer: EcoGenius does not store personal data. Users are advised not to upload personal photos or identifying information.
          </p>
        </div>
      </footer>
    </div>
  );
}
