import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, Globe, Smartphone, Users, Shield } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (role: 'citizen' | 'volunteer' | 'admin') => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [language, setLanguage] = useState('en');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [selectedRole, setSelectedRole] = useState<'citizen' | 'volunteer' | 'admin'>('citizen');

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'bn', name: 'বাংলা' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'ta', name: 'தமிழ்' },
  ];

  const roles = [
    {
      type: 'citizen' as const,
      title: 'Citizen',
      description: 'Participate in events, vote in polls, report issues',
      icon: Users,
    },
    {
      type: 'volunteer' as const,
      title: 'Volunteer',
      description: 'Help organize events, assist citizens, track activities',
      icon: Users,
    },
    {
      type: 'admin' as const,
      title: 'Admin',
      description: 'Manage events, view analytics, oversee operations',
      icon: Shield,
    },
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete(selectedRole);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-orange-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-xl">
            {step === 1 && 'Select Language'}
            {step === 2 && 'Verify Phone Number'}
            {step === 3 && 'Choose Your Role'}
            {step === 4 && 'Allow Permissions'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 1 && (
            <div className="space-y-3">
              {languages.map((lang) => (
                <Button
                  key={lang.code}
                  variant={language === lang.code ? 'default' : 'outline'}
                  className="w-full justify-start"
                  onClick={() => setLanguage(lang.code)}
                >
                  {lang.name}
                </Button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block mb-2">Phone Number</label>
                <Input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              {phone && (
                <div>
                  <label className="block mb-2">Enter OTP</label>
                  <Input
                    type="text"
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    OTP sent to {phone}
                  </p>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <Button
                    key={role.type}
                    variant={selectedRole === role.type ? 'default' : 'outline'}
                    className="w-full p-4 h-auto flex-col items-start"
                    onClick={() => setSelectedRole(role.type)}
                  >
                    <div className="flex items-center w-full mb-2">
                      <Icon className="w-5 h-5 mr-2" />
                      <span>{role.title}</span>
                      {selectedRole === role.type && (
                        <CheckCircle className="w-4 h-4 ml-auto" />
                      )}
                    </div>
                    <p className="text-sm text-left opacity-70">
                      {role.description}
                    </p>
                  </Button>
                );
              })}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="text-center">
                <p className="mb-4">
                  We need these permissions to provide you with the best experience:
                </p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center p-3 bg-muted rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4>Location Access</h4>
                    <p className="text-sm text-muted-foreground">
                      For attendance tracking and nearby events
                    </p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-muted rounded-lg">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6z" />
                    </svg>
                  </div>
                  <div>
                    <h4>Notifications</h4>
                    <p className="text-sm text-muted-foreground">
                      Stay updated on events and emergencies
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <Button 
            onClick={handleNext} 
            className="w-full"
            disabled={
              (step === 2 && (!phone || otp.length !== 6)) ||
              (step === 1 && !language)
            }
          >
            {step === 4 ? 'Get Started' : 'Continue'}
          </Button>

          <div className="flex justify-center space-x-2 mt-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i <= step ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}