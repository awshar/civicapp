import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { ArrowLeft, Heart, CreditCard, Smartphone, Building2, Receipt } from 'lucide-react';

interface DonationsScreenProps {
  onBack: () => void;
}

export function DonationsScreen({ onBack }: DonationsScreenProps) {
  const [amount, setAmount] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [showSuccess, setShowSuccess] = useState(false);

  const presetAmounts = [100, 500, 1000, 2500, 5000];

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: Smartphone, description: 'PhonePe, Google Pay, Paytm' },
    { id: 'card', name: 'Card', icon: CreditCard, description: 'Credit/Debit Card' },
    { id: 'netbanking', name: 'Net Banking', icon: Building2, description: 'Online Banking' },
  ];

  const recentDonations = [
    { id: 1, amount: 1000, cause: 'Healthcare Initiative', date: 'Dec 10, 2024', txnId: 'TXN12345' },
    { id: 2, amount: 500, cause: 'Education Fund', date: 'Dec 5, 2024', txnId: 'TXN12344' },
    { id: 3, amount: 2000, cause: 'Infrastructure Development', date: 'Nov 28, 2024', txnId: 'TXN12343' },
  ];

  const handlePresetSelect = (preset: number) => {
    setSelectedPreset(preset);
    setAmount(preset.toString());
  };

  const handleCustomAmount = (value: string) => {
    setAmount(value);
    setSelectedPreset(null);
  };

  const handleDonate = () => {
    if (amount && parseInt(amount) > 0) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setAmount('');
        setSelectedPreset(null);
      }, 3000);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl mb-2">Thank You!</h2>
            <p className="text-muted-foreground mb-4">
              Your donation of ₹{amount} has been received successfully.
            </p>
            <div className="bg-gray-50 p-3 rounded-lg mb-4">
              <p className="text-sm text-muted-foreground">Transaction ID</p>
              <p className="font-mono text-sm">TXN{Date.now()}</p>
            </div>
            <Button onClick={onBack} className="w-full">
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center sticky top-0 z-10">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg ml-2">Make a Donation</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Impact Banner */}
        <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <CardContent className="p-4">
            <div className="flex items-center mb-2">
              <Heart className="w-6 h-6 mr-2" />
              <h3>Support Our Mission</h3>
            </div>
            <p className="text-sm opacity-90">
              Your contributions help us serve the community better through healthcare, education, and infrastructure development.
            </p>
          </CardContent>
        </Card>

        {/* Amount Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Donation Amount</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {presetAmounts.map((preset) => (
                <Button
                  key={preset}
                  variant={selectedPreset === preset ? 'default' : 'outline'}
                  onClick={() => handlePresetSelect(preset)}
                  className="h-12"
                >
                  ₹{preset}
                </Button>
              ))}
            </div>
            
            <div>
              <label className="block text-sm mb-2">Custom Amount</label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => handleCustomAmount(e.target.value)}
                className="text-lg"
              />
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <Button
                    key={method.id}
                    variant={paymentMethod === method.id ? 'default' : 'outline'}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setPaymentMethod(method.id)}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    <div className="text-left">
                      <div>{method.name}</div>
                      <div className="text-xs opacity-70">{method.description}</div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Donate Button */}
        <Button 
          onClick={handleDonate}
          disabled={!amount || parseInt(amount) <= 0}
          className="w-full"
          size="lg"
        >
          <Heart className="w-5 h-5 mr-2" />
          Donate ₹{amount || '0'}
        </Button>

        {/* Recent Donations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Receipt className="w-5 h-5 mr-2" />
              Recent Donations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentDonations.map((donation) => (
                <div key={donation.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="text-sm">{donation.cause}</h4>
                    <p className="text-xs text-muted-foreground">{donation.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹{donation.amount}</p>
                    <p className="text-xs text-muted-foreground">{donation.txnId}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center">
              <p className="text-sm">
                <span className="font-medium">Total Contributed: ₹3,500</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Thank you for your support!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}