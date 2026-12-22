'use client';

import React from 'react';
import { InformationSection } from '@/components/home/InformationSection';
import { RemoteDietIntakeForm } from '@/components/reservation/RemoteDietIntakeForm';

const reservationTheme = {
  '--site-primary': '#083560',
  '--site-primary-dark': '#01223D',
  '--site-primary-medium': '#123961',
  '--site-primary-muted': '#476786',
  '--site-sub': '#EAF0F7',
  '--color-primary': '#083560',
  '--color-primary-dark': '#01223D',
  '--color-primary-medium': '#123961',
  '--color-primary-muted': '#476786',
  '--color-sub': '#EAF0F7',
} as React.CSSProperties & Record<`--${string}`, string>;

export default function ReservationPage() {
  return (
    <main className="min-h-screen bg-[#F7F9FC]" style={reservationTheme}>
      <section className="px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-[960px]">
          <div className="mb-12 text-center sm:mb-16">
            <p className="mb-3 text-sm font-bold tracking-[0.16em] text-[#123961]">REMOTE DIET INTAKE</p>
            <h1 className="break-keep text-[26px] font-bold leading-[1.32] tracking-[-0.045em] text-[#083560] sm:text-4xl sm:leading-[1.2]">
              진한의원 한약 처방{' '}
              <br className="sm:hidden" />
              비대면 간편 접수
            </h1>
            <p className="mt-3.5 break-keep text-[13px] font-medium leading-relaxed tracking-[-0.02em] text-slate-600 min-[360px]:text-[14px] sm:mt-4 sm:text-base">
              (단, 다이어트 한약은 부산 지역 환자분만{' '}
              <br className="sm:hidden" />
              비대면 진료 가능, 1회 한정)
            </p>
          </div>

          <RemoteDietIntakeForm />
        </div>
      </section>

      <InformationSection />
    </main>
  );
}
