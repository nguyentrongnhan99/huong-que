import { serverText } from '@/lib/server-locale';
import { LocaleLink as Link } from '@/components/locale-provider';

export default async function NotFound(){
  const t = await serverText();
  return <section className="page-hero"><h1>{t("Không tìm thấy trang này")}</h1><p>{t("Mời bạn quay lại trang chủ để tiếp tục khám phá Miên Hương.")}</p><Link className="btn" href="/">{t("Về trang chủ")}</Link></section>;
}
