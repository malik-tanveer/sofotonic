// import { BarChart3, Building2, Lock, Newspaper, QrCode, Receipt } from "lucide-react";
import { BarChart3, Newspaper, Receipt } from "lucide-react";

interface ProductPreviewProps {
  slug: string;
}

export default function ProductPreview({ slug }: ProductPreviewProps) {
  if (slug === "smartbiz-os") {
    return (
      <div
        aria-label="SmartBiz OS workspace interface preview"
        className="min-w-0 rounded-xl border border-[#4F7C82]/35 bg-[#0B2E33] p-3 text-white sm:p-4"
      >
        <div className="flex items-center justify-between border-b border-[#4F7C82]/30 pb-2.5 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B8E3E9]" />
            <span className="text-xs font-semibold text-[#B8E3E9]">SmartBiz OS · Workspace</span>
          </div>
          <span className="text-[10px] font-medium text-[#93B1B5] uppercase tracking-wider">
            Concept UI
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
          <div className="min-w-0 rounded-lg bg-white/5 border border-[#4F7C82]/30 p-2 sm:p-2.5">
            <Receipt size={14} className="text-[#B8E3E9]" aria-hidden="true" />
            <div className="mt-2 h-2 w-12 rounded bg-[#B8E3E9]/70" />
            <div className="mt-1.5 h-1.5 w-16 rounded bg-[#93B1B5]/40" />
          </div>
          <div className="min-w-0 rounded-lg bg-white/5 border border-[#4F7C82]/30 p-2 sm:p-2.5">
            <BarChart3 size={14} className="text-[#B8E3E9]" aria-hidden="true" />
            <div className="mt-2 flex items-end gap-1 h-5">
              <span className="w-2 h-2.5 rounded-xs bg-[#4F7C82]" />
              <span className="w-2 h-4 rounded-xs bg-[#93B1B5]" />
              <span className="w-2 h-5 rounded-xs bg-[#B8E3E9]" />
            </div>
          </div>
          <div className="min-w-0 rounded-lg bg-white/5 border border-[#4F7C82]/30 p-2 sm:p-2.5">
            <span className="text-[10px] font-semibold text-[#93B1B5]">Stock</span>
            <div className="mt-2 h-2 w-14 rounded bg-[#4F7C82]/80" />
            <div className="mt-1.5 h-1.5 w-10 rounded bg-[#93B1B5]/40" />
          </div>
        </div>
      </div>
    );
  }

  // if (slug === "estavo") {
  //   return (
  //     <div
  //       aria-label="ESTAVO real estate platform interface preview"
  //       className="rounded-xl border border-[#4F7C82]/35 bg-[#0B2E33] p-3 text-white sm:p-4"
  //     >
  //       <div className="flex items-center justify-between border-b border-[#4F7C82]/30 pb-2.5 mb-3">
  //         <div className="flex items-center gap-2">
  //           <Building2 size={14} className="text-[#B8E3E9]" aria-hidden="true" />
  //           <span className="text-xs font-semibold text-[#B8E3E9]">ESTAVO · Property Hub</span>
  //         </div>
  //         <span className="text-[10px] font-medium text-[#93B1B5] uppercase tracking-wider">
  //           Platform UI
  //         </span>
  //       </div>
  //       <div className="grid grid-cols-2 gap-2.5">
  //         <div className="rounded-lg bg-white/5 border border-[#4F7C82]/30 p-2.5">
  //           <div className="h-6 rounded bg-[#4F7C82]/40 mb-2" />
  //           <div className="h-2 w-20 rounded bg-[#B8E3E9]/80" />
  //           <div className="mt-1.5 h-1.5 w-14 rounded bg-[#93B1B5]/45" />
  //         </div>
  //         <div className="rounded-lg bg-white/5 border border-[#4F7C82]/30 p-2.5">
  //           <div className="text-[10px] text-[#B8E3E9] font-semibold">Roles</div>
  //           <div className="mt-2 space-y-1.5">
  //             <div className="h-1.5 w-full rounded bg-[#93B1B5]/40" />
  //             <div className="h-1.5 w-4/5 rounded bg-[#93B1B5]/40" />
  //             <div className="h-1.5 w-3/4 rounded bg-[#B8E3E9]/60" />
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // if (slug === "sofomsg") {
  //   return (
  //     <div
  //       aria-label="Sofomsg secret messaging interface preview"
  //       className="rounded-xl border border-[#4F7C82]/35 bg-[#0B2E33] p-3 text-white sm:p-4"
  //     >
  //       <div className="flex items-center justify-between border-b border-[#4F7C82]/30 pb-2.5 mb-3">
  //         <div className="flex items-center gap-2">
  //           <Lock size={14} className="text-[#B8E3E9]" aria-hidden="true" />
  //           <span className="text-xs font-semibold text-[#B8E3E9]">Sofomsg · Private Link</span>
  //         </div>
  //         <span className="text-[10px] font-medium text-[#93B1B5] uppercase tracking-wider">
  //           Privacy UI
  //         </span>
  //       </div>
  //       <div className="flex items-center gap-3">
  //         <div className="flex-1 rounded-lg bg-white/5 border border-[#4F7C82]/30 p-2.5 space-y-2">
  //           <div className="h-2 w-24 rounded bg-[#B8E3E9]/80" />
  //           <div className="h-5 rounded bg-[#071D21] border border-[#4F7C82]/40 px-2 flex items-center">
  //             <span className="text-[10px] tracking-widest text-[#93B1B5]">••••••••</span>
  //           </div>
  //         </div>
  //         <div className="w-14 h-14 rounded-lg bg-[#B8E3E9]/15 border border-[#B8E3E9]/40 flex items-center justify-center shrink-0">
  //           <QrCode size={24} className="text-[#B8E3E9]" aria-hidden="true" />
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div
      aria-label="Sofotonic Brief news platform interface preview"
      className="rounded-xl border border-[#4F7C82]/35 bg-[#0B2E33] p-3 text-white sm:p-4"
    >
      <div className="flex items-center justify-between border-b border-[#4F7C82]/30 pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <Newspaper size={14} className="text-[#B8E3E9]" aria-hidden="true" />
          <span className="text-xs font-semibold text-[#B8E3E9]">Sofotonic Brief · Feed</span>
        </div>
        <span className="text-[10px] font-medium text-[#93B1B5] uppercase tracking-wider">
          AI Briefs
        </span>
      </div>
      <div className="space-y-2">
        <div className="rounded-lg bg-white/5 border border-[#4F7C82]/30 p-2.5">
          <div className="h-2 w-32 rounded bg-[#B8E3E9]/80" />
          <div className="mt-1.5 h-1.5 w-full rounded bg-[#93B1B5]/40" />
        </div>
        <div className="rounded-lg bg-white/5 border border-[#4F7C82]/30 p-2.5">
          <div className="h-2 w-28 rounded bg-[#B8E3E9]/70" />
          <div className="mt-1.5 h-1.5 w-4/5 rounded bg-[#93B1B5]/40" />
        </div>
      </div>
    </div>
  );
}
