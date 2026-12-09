'use client';

import { useText } from '@/components/locale-provider';
import type { CartItem } from '@/lib/cart';
import { getPackaging } from '@/lib/packaging';
import { getStudioPackageVariant, getStudioPattern, getStudioScent, getWaxColor, studioGlazes, studioLayers, studioShapes } from '@/lib/studio';

export function ProductionSheet({ orderCode, items }: { orderCode: string; items: unknown }) {
  const t = useText();
  let lines: unknown = items;
  if (typeof items==='string') {
    try { lines=JSON.parse(items); }
    catch { return null; }
  }
  if (!Array.isArray(lines)) return null;
  const designs=(lines as CartItem[]).flatMap((item,index)=>{
    const design=item?.selection;
    if (design?.kind!=='studio') return [];
    const layers=design.layers ?? design.scents.map(scentId=>({scentId,waxColorId:'white'}));
    const shape=studioShapes.find(option=>option.id===(design.shape ?? 'classic'))?.name;
    const glaze=studioGlazes.find(option=>option.id===design.glaze)?.name;
    const motif=getStudioPattern(design.pattern)?.name;
    const variant=getStudioPackageVariant(design.packaging, design.packagingVariant);
    const placement=design.placement;
    const card=[
      design.name + ' × ' + item.quantity,
      'Dáng hũ: ' + (shape ?? design.shape),
      'Màu men: ' + (glaze ?? design.glaze),
      'Họa tiết: ' + (motif ?? design.pattern),
      ...(placement ? [`Vị trí họa tiết: ${Math.round(placement.turn * 360)}° từ mặt trước, cao ${Math.round(placement.height * 100)}% từ đáy, kích thước ${Math.round(placement.scale * 100)}%`] : []),
      ...layers.map(({scentId,waxColorId},i)=>
        (layers.length>1 ? studioLayers[i] : 'Sáp') + ': ' + (getStudioScent(scentId)?.name ?? scentId) + ' / ' + (getWaxColor(waxColorId)?.name ?? waxColorId)),
      'Bao bì: ' + (getPackaging(design.packaging)?.name ?? design.packaging) + (variant ? ` – ${variant.name}` : ''),
      'Vị trí QR: ' + (design.qrId ? design.qrSide === 'label' ? 'Nhãn QR rời' : design.qrSide === 'front' ? 'Mặt trước' : 'Mặt sau hũ' : 'Không có'),
    ];
    return [{index,card}];
  });
  if (!designs.length) return null;
  const text=['MIÊN HƯƠNG · PHIẾU THIẾT KẾ',orderCode,...designs.map(({card})=>card.join('\n'))].join('\n\n');
  return <details className="feedback-production">
    <summary>{t("Phiếu thiết kế")}</summary>
    {designs.map(({index,card})=><ul key={index}>{card.map(line=><li key={line}>{line}</li>)}</ul>)}
    <a className="text-link" download={orderCode+'-thiet-ke.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent(text)}>{t("Tải phiếu cho xưởng")}</a>
  </details>;
}
