import type { SupportBlock, SupportGroup } from './support-content';

type Entry = [title: string, ...body: SupportBlock[]];

function group(id: string, title: string, entries: Entry[], contactIndex?: number): SupportGroup {
  return {
    id, title,
    items: entries.map(([heading, ...body], index) => ({
      title: heading,
      body,
      contact: index === contactIndex,
    })),
  };
}

export const englishFaqIntroduction = 'Every question deserves to be heard. Learn more about our fragrances, preserving memories, and sharing them with the people you love.';
export const englishFaqContact = 'Still have a question? Contact Miên Hương and we’ll be happy to help.';

export const englishFaqGroups = [
  group('san-pham', 'Products', [
    ['Which candle should I start with?', [
      'Chạm Hương is a set of three samples to help you find your favorite fragrance.',
      'Gửi Hương offers ready-designed 180g candles inspired by Vietnamese heritage and memories.',
      'Dệt Hương lets you personalize a 180g candle around your own story, preferences, and finishing touches.',
    ]],
    ['Is Chạm Hương a single candle with three layers?',
      'Chạm Hương includes three separate 20g candles in three fragrances you choose. Try each on its own before choosing a full-size Gửi Hương or Dệt Hương candle.',
      'Choose Dệt Hương if you want to combine fragrance layers in one custom candle.'],
    ['How long do the candles burn?',
      'Burn time depends on wax weight, candle size, wick, and conditions. Check the product information and follow the care instructions for that candle.'],
  ]),
  group('ca-nhan-hoa', 'Personalization & Dệt Hương', [
    ['How do I customize a candle?', 'Open Dệt Hương and follow these steps:', [
      'Choose a memory or start from your preferences.',
      'Explore the suggested scents and adjust the fragrance layers.',
      'Choose a glaze and decorative motif for the ceramic jar.',
      'Name the candle and add a written message or a voice message with a QR code.',
      'Choose the packaging, review the design, and place your order.',
    ]],
    ['What do the three layers in Dệt Hương mean?', 'Each layer represents a chapter in your story:', [
      'Opening: the first scent that brings memories and emotions to mind.',
      'Heart: the main scent that captures the deepest part of your story.',
      'Lasting Impression: the final scent and the detail you want to remember.',
    ], 'As the candle burns, you can discover each layer in turn.'],
    ['What does the QR code on the jar open?',
      'The Dệt Hương QR code opens the sender’s recording. Written messages are included separately on the card.',
      'Scan the code on the back of the jar or on the separate QR tag, then press play.'],
  ]),
  group('don-hang', 'Orders & Shipping', [
    ['How long does it take to prepare an order?',
      'Preparation depends on the collection and the personalization or packaging requested.',
      'Chạm Hương is prepared using standard options. Gửi Hương and Dệt Hương may need extra time for customization or special packaging.',
      'Miên Hương will confirm order details and the estimated preparation time. Transit time depends on the destination and carrier.'],
    ['Can I request express delivery?',
      'Express delivery depends on the address, stock, and preparation time. Contact Miên Hương to check availability.',
      'Express delivery for a custom candle applies to transit time once the candle is ready.'],
  ]),
  group('bao-quan', 'Candle Care & Storage', [
    ['How do I use a scented candle safely?',
      'Miên Hương uses soy wax. Gửi Hương and Dệt Hương come in Bát Tràng ceramic jars, while Chạm Hương uses aluminum tins.', [
        'Place the candle on a flat, stable, heat-resistant surface.',
        'Keep it away from flammable materials, children, and pets.',
        'Keep the candle within sight while burning.',
        'Burn it in a well-ventilated room and follow the included instructions.',
      ], 'If you experience discomfort or fragrance sensitivity, stop using the candle and ventilate the room.'],
    ['How should I store my candle?',
      'Store your candle in a cool, dry place away from direct sunlight and high heat. Replace the lid after the candle has cooled completely. Trim the wick to about 5 mm before lighting.'],
    ['How do I tell if my candle is past its recommended use period?',
      'Watch for unusual changes in the fragrance or wax, or a wick that no longer burns normally. Stop using the candle if you notice any of these signs and contact Miên Hương for help.',
      'Check the recommended use period supplied with the product.'],
  ]),
];

export const englishPolicyGroups = [
  group('bao-mat', 'Privacy', [
    ['1. Our privacy commitment', 'This policy explains how Miên Hương collects, uses, stores, and protects your personal information when you browse the site, order a product, or use personalization services.'],
    ['2. Information we collect', [
      'Contact details such as your name, email, phone number, and shipping address.',
      'Transaction details such as products selected, order history, and payment method and status.',
      'Personalization details such as stories, candle names, messages, recordings, and design choices.',
      'Technical details such as device, browser, cookies, and site interactions.',
    ]],
    ['3. How we use information', 'We use information to process and deliver orders, create personalized items, provide support, improve the site and products, send offers with your consent, and comply with legal obligations.'],
    ['4. Keeping stories and personal content private', 'We use stories, messages, and recordings to provide the service you requested. Publishing them, using them in advertising, or using them to train AI requires appropriate consent. Using Dệt Hương does not give consent to publish your story.'],
    ['5. Sharing information', 'Miên Hương does not sell personal information. We share only what is necessary with delivery, payment, production, and technology providers, or when legally required.'],
    ['6. Retention and protection', 'We use technical and administrative measures to limit unauthorized access, use, or disclosure. We retain information for as long as needed to provide services, handle transactions, and meet legal obligations.'],
    ['7. Your rights', 'To the extent permitted by law, you may ask to access, correct, delete, or restrict processing of personal information. You can also withdraw consent and opt out of marketing.'],
    ['8. Cookies', 'Cookies can keep you signed in or save your preferences. You can manage cookies and site data in your browser.'],
  ]),
  group('dieu-khoan', 'Terms', [
    ['1. Scope', 'These terms apply when you browse the Miên Hương website, create an account, place an order, or use its services.'],
    ['2. Product information', 'Miên Hương aims to accurately describe ingredients, weight, fragrance, design, price, and care instructions. Handmade glazes and patterns may differ slightly from the images on the site.'],
    ['3. Customer responsibilities', 'Provide accurate and complete order information, check details before confirming, keep your account secure, follow care instructions, and use the website lawfully without infringing others’ rights.'],
    ['4. Miên Hương’s responsibilities', 'Miên Hương provides clear information, fulfills confirmed orders, protects personal information, and handles support requests. If an order cannot be fulfilled as agreed, we will contact you and propose a solution.'],
    ['5. Intellectual property', 'Brand names, logos, images, content, and designs owned or lawfully used by Miên Hương are protected by law. You retain rights to stories, messages, images, and recordings you create or lawfully own.'],
    ['6. Community content', 'Customers can share experiences, reviews, and stories in available community areas. Miên Hương may moderate unlawful, misleading, harmful, or privacy-infringing content.'],
    ['7. Disputes', 'We seek to resolve issues through good-faith discussion. If no agreement is reached, Vietnamese law applies.'],
    ['8. Changes to these terms', 'Miên Hương may update these terms to reflect business operations or legal requirements. Changes will be published on the website and will not reduce lawful rights in existing transactions.'],
  ]),
  group('thanh-toan', 'Payments', [
    ['1. Ordering', 'You can buy Chạm Hương or Gửi Hương candles, or design your own in Dệt Hương. Check the products, design, quantity, delivery address, and total before confirming.'],
    ['2. Payment method', 'Checkout shows a QR code with the order code and total. You can copy the reference and confirm the order for Miên Hương to receive it. Payment and order status are displayed separately. Contact us if you need help.'],
    ['3. Payment for custom orders', 'Dệt Hương designs and full payment must be confirmed before production so Miên Hương can prepare the materials and work for your candle.'],
    ['4. Prices and charges', 'Prices are in Vietnamese đồng (VND). Shipping, personalization, gift packaging, and other charges are shown before confirmation. Miên Hương does not add charges without your agreement.'],
    ['5. Offers and vouchers', 'Offers depend on their published dates, eligibility, and terms. Vouchers cannot be exchanged for cash. The terms of each offer specify whether it can be combined with another.'],
    ['6. Payment safety', 'Miên Hương never requests banking passwords, one-time codes, or verification details by phone or message. Contact Miên Hương and your payment provider if you notice unusual activity.'],
  ]),
  group('van-chuyen', 'Shipping', [
    ['1. Delivery coverage', 'Miên Hương aims to deliver across Vietnam, subject to carrier coverage. You can send orders to yourself or directly to a gift recipient.'],
    ['2. Estimated preparation time', [
      'Chạm Hương: 1–2 business days.',
      'Gửi Hương: 1–2 business days for ready-to-ship products.',
      'Dệt Hương: 3–7 business days after design and payment confirmation.',
    ], 'Miên Hương will provide a separate estimate for special requests and bulk orders.'],
    ['3. Estimated transit time', [
      'Central Ho Chi Minh City: 1–2 business days.',
      'Other provinces and cities: 2–5 business days.',
      'Remote areas and islands: depends on the carrier.',
    ], 'Transit times can vary during public holidays, Tết, and other circumstances.'],
    ['4. Shipping fees', 'Fees depend on destination, order weight, and shipping method, and are shown before you confirm the order.'],
    ['5. Express delivery', 'You can request express shipping in supported areas, subject to availability and the carrier’s capacity. Dệt Hương still requires time to make your candle.'],
    ['6. Sending gifts', 'Miên Hương can deliver directly to the recipient you provide. You can select gift packaging, add a message, or ask us to leave the price out of the parcel.'],
    ['7. Protective packaging', 'Ceramic products are packed with protective materials to reduce the risk of impact, cracking, or temperature-related damage.'],
    ['8. Delivery problems', 'If a shipment is lost, misdelivered, unusually late, or damaged, Miên Hương will work with the carrier to investigate and find a solution.'],
  ]),
  group('doi-tra', 'Returns', [
    ['1. When a return or refund is available', [
      'The product arrives cracked, broken, or damaged.',
      'A defect affects quality or safety.',
      'The product, fragrance, design, or quantity is incorrect.',
      'A personalized item differs from the confirmed design.',
      'Paid accessories, packaging, or services are missing.',
      'The QR code fails because of an issue attributable to Miên Hương.',
    ]],
    ['2. When to contact us', 'Please contact us within 48 hours of delivery for immediately visible issues such as breakage, incorrect items, or missing products. Quality issues that appear during use are considered individually. This timeframe does not limit statutory consumer rights.'],
    ['3. Change-of-mind returns', 'We do not accept preference-based returns for a fragrance you no longer like, used items without defects, personalized products that match the approved design, or damage from incorrect use or storage. Miên Hương remains responsible for faulty items and unmet commitments.'],
    ['4. Handmade variations', 'Minor differences in ceramic glaze, brushwork, or pattern are natural as long as they do not affect functionality, safety, or the agreed design.'],
    ['5. Return procedure', 'Contact Miên Hương with your order code and a description. Add photos or video if available. After verification, we will agree on a replacement, correction, or refund and carry it out. An unboxing video is helpful and is not the only way to support a request.'],
    ['6. Return shipping costs', 'Miên Hương covers return shipping when the issue is our responsibility or that of the carrier we selected.'],
    ['7. Refunds', 'Refunds are made via the original payment method or another agreed method. Allow an estimated 3–7 business days after approval.'],
    ['8. Changes and cancellations', 'You can request a change or cancellation before packing or production begins. If a custom item is already in production, we will assess the actual progress and costs and explain your options.'],
  ]),
  group('ca-nhan-hoa', 'Personalization', [
    ['1. Personalization options', 'Dệt Hương lets you design a candle around your story, with fragrance layers, glaze, pattern, name, message, QR code, and packaging. Options depend on availability and design feasibility.'],
    ['2. Fragrance suggestions', 'Suggestions are based on your story and preferences. You can adjust them and make your final choices before ordering.'],
    ['3. Confirming your design', 'Check the scent layers, glaze, pattern, name, message, and QR content before ordering. We create the confirmed design. The returns policy applies if Miên Hương makes an error.'],
    ['4. Three-layer candles', 'The three layers represent Opening, Heart, and Lasting Impression. The layers can naturally blend as the candle burns. Intensity and perception depend on room size, temperature, use, and fragrance.'],
    ['5. Preview and finished product', 'Glaze, colors, and handcrafted details may differ slightly from the preview because of lighting, screens, or production. We will discuss any significant change with you before making it.'],
    ['6. Ownership of personalized content', 'You retain rights to stories, messages, and recordings you create or lawfully own. Miên Hương uses them to provide the requested service. Please respect others’ privacy, intellectual property, and legal rights.'],
    ['7. QR codes and privacy', 'The Dệt Hương QR code opens the recording from the back of the jar or a separate tag. Written messages come on a card. The recording is unpublished, but people with the QR code or its link may be able to access it. Keep passwords, financial details, and sensitive information out of your message.'],
    ['8. How long QR content is stored', 'Ask Miên Hương about retention before confirming an order. You may request help editing, removing, or saving your content once we verify your authority to manage it.'],
    ['9. Sharing with the community', 'We ask for separate consent before sharing personal stories. You may choose to share anonymously or under your name.'],
  ]),
  group('lien-he', 'Contact & Support', [
    ['1. Miên Hương is here to listen', 'Ask us about fragrances or share a special request for your gift.'],
    ['2. Contact details'],
    ['3. What we can help with', 'We can help with products and fragrances, Dệt Hương designs, order lookups and changes, payment and shipping, returns and refunds, personalized messages and QR codes, candle care, and feedback.'],
    ['4. How we handle requests', 'For an order question, include your order code, contact details, and what happened. We will verify the information and work with you on a solution.'],
    ['5. Share your feedback', 'Your feedback helps Miên Hương improve every fragrance experience.'],
  ], 1),
];
