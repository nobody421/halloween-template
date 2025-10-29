import React from 'react';
import { Calendar, Clock, MapPin, Ghost, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const HalloweenPartyInfo: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 flex flex-col items-center justify-center font-serif">
      <Card className="w-full max-w-3xl bg-gray-800 border-4 border-orange-600 shadow-2xl shadow-orange-900/50">
        <CardHeader className="text-center p-6 border-b border-orange-600">
          <div className="flex items-center justify-center space-x-4 mb-2">
            <Ghost className="w-8 h-8 text-purple-400 animate-pulse" />
            <CardTitle className="text-4xl sm:text-5xl font-extrabold text-orange-400 tracking-wider uppercase">
              The Haunted Hootenanny
            </CardTitle>
            <Ghost className="w-8 h-8 text-purple-400 animate-pulse" />
          </div>
          <p className="text-xl text-gray-300 mt-2">A Night of Frights & Fun!</p>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          
          {/* Details Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            
            <div className="flex flex-col items-center space-y-2 p-4 bg-gray-700 rounded-lg border border-gray-600">
              <Calendar className="w-6 h-6 text-red-400" />
              <p className="font-semibold text-lg">Date</p>
              <p className="text-orange-300">October 31st, 2024</p>
            </div>

            <div className="flex flex-col items-center space-y-2 p-4 bg-gray-700 rounded-lg border border-gray-600">
              <Clock className="w-6 h-6 text-red-400" />
              <p className="font-semibold text-lg">Time</p>
              <p className="text-orange-300">8:00 PM until the break of dawn</p>
            </div>

            <div className="flex flex-col items-center space-y-2 p-4 bg-gray-700 rounded-lg border border-gray-600">
              <MapPin className="w-6 h-6 text-red-400" />
              <p className="font-semibold text-lg">Location</p>
              <p className="text-orange-300">The Old Abandoned Mansion (123 Spooky Lane)</p>
            </div>
          </div>

          <Separator className="bg-orange-600 my-6" />

          {/* Highlights Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-center text-purple-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5 mr-2" />
              Highlights
              <Sparkles className="w-5 h-5 ml-2" />
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300 mx-auto max-w-md">
              <li>Costume Contest (Prizes for Scariest, Funniest, and Most Original!)</li>
              <li>Spooky Cocktails & Potions</li>
              <li>DJ Graveyard Shift spinning terrifying tunes</li>
              <li>Haunted Photo Booth</li>
            </ul>
          </div>

          <Separator className="bg-orange-600 my-6" />

          {/* RSVP Section */}
          <div className="text-center space-y-3">
            <p className="text-xl font-bold text-red-500">Don't be a scaredy-cat!</p>
            <p className="text-lg text-gray-300">RSVP by October 25th to ensure your spot in the crypt.</p>
            <a 
              href="#" 
              className="inline-block px-8 py-3 mt-4 text-lg font-bold text-white bg-red-700 rounded-full hover:bg-red-800 transition duration-300 transform hover:scale-105 shadow-lg shadow-red-900/50"
            >
              RSVP Now!
            </a>
          </div>

        </CardContent>
      </Card>
    </div>
  );
};

export default HalloweenPartyInfo;