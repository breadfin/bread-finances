import React, { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RatesAndBenefits } from './components/RatesAndBenefits';
import { EmiCalculator } from './components/EmiCalculator';
import { HowItWorks } from './components/HowItWorks';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { OfficialAppDownloadPopup } from './components/OfficialAppDownloadPopup';
import { DEFAULT_LOAN_AMOUNT, DEFAULT_TENURE_MONTHS } from './utils/emi';

export default function App() {
  const [loanAmount, setLoanAmount] = useState(DEFAULT_LOAN_AMOUNT);
  const [tenureMonths, setTenureMonths] = useState(DEFAULT_TENURE_MONTHS);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SplashScreen />
      <Navbar />

      <main>
        <HeroSection />
        <RatesAndBenefits />
        <EmiCalculator
          amount={loanAmount}
          tenureMonths={tenureMonths}
          onAmountChange={setLoanAmount}
          onTenureChange={setTenureMonths}
        />
        <HowItWorks />
        <DownloadSection />
      </main>

      <Footer />
      <OfficialAppDownloadPopup />
    </div>
  );
}
