const CATEGORIES = [
  { id: 'novels', name: 'روايات' },
  { id: 'science', name: 'كتب علمية' },
  { id: 'self', name: 'تطوير ذات' },
  { id: 'kids', name: 'أطفال' },
  { id: 'history', name: 'تاريخ' },
  { id: 'religion', name: 'دين' }
];

const BOOKS = [
  { id: 1, title: 'مئة عام من العزلة', author: 'غابرييل غارسيا ماركيز', cat: 'novels', price: 18, stock: 12, googleId: 'pgPWOaOctq8C', desc: 'ملحمة عائلة بوينديا في قرية ماكوندو، حيث تتكرر الحكايات وتتشابك مصائر الأجيال.' },
  { id: 2, title: 'الجريمة والعقاب، الجزء الأول', author: 'فيودور دوستويفسكي', cat: 'novels', price: 22, stock: 8, googleId: '89cVDgAAQBAJ', desc: 'رواية نفسية عن طالب فقير يرتكب جريمة ويعاني من عذاب الضمير.' },
  { id: 3, title: '1984', author: 'جورج أورويل', cat: 'novels', price: 16, stock: 20, googleId: 'GbxnEQAAQBAJ', desc: 'رواية ديستوبية عن مجتمع خاضع للمراقبة الشاملة.' },
  { id: 4, title: 'الخيميائي', author: 'باولو كويلو', cat: 'novels', price: 15, stock: 15, googleId: 'FEL8DlqjYEkC', desc: 'قصة راعٍ إسباني يبحث عن كنز في مصر.' },
  { id: 5, title: 'الفيزياء الجامعية', author: 'هيو يونغ وروجر فريدمان', cat: 'science', price: 30, stock: 6, googleId: 'WsigBwAAQBAJ', desc: 'مرجع جامعي في مبادئ الفيزياء والفيزياء الحديثة.' },
  { id: 6, title: 'أصل الأنواع', author: 'تشارلز داروين', cat: 'science', price: 28, stock: 5, googleId: '9G7oEAAAQBAJ', desc: 'العمل الأساسي حول التطور والانتقاء الطبيعي.' },
  { id: 7, title: 'الكون', author: 'كارل ساغان', cat: 'science', price: 32, stock: 4, googleId: 'EIqoiww1r9sC', desc: 'رحلة في الفضاء والزمن والعلم.' },
  { id: 8, title: 'الذكاء الاصطناعي: مدخل حديث', author: 'ستيوارت راسل وبيتر نورفيغ', cat: 'science', price: 26, stock: 9, googleId: 'Na8rAAAAQBAJ', desc: 'مرجع شامل لنظريات الذكاء الاصطناعي وتطبيقاته.' },
  { id: 9, title: 'العادات الذرية', author: 'جيمس كلير', cat: 'self', price: 20, stock: 25, googleId: 'vFnHDwAAQBAJ', desc: 'بناء عادات جيدة وكسر السيئة بخطوات صغيرة.' },
  { id: 10, title: 'التفكير، سريع وبطيء', author: 'دانيال كانيمان', cat: 'self', price: 24, stock: 11, googleId: 'ZuKTvERuPG8C', desc: 'رحلة إلى طريقتَي التفكير السريع والبطيء، وكيف تؤثران في أحكامنا وقراراتنا.' },
  { id: 11, title: 'قوة العادات', author: 'تشارلز دوهيغ', cat: 'self', price: 19, stock: 14, googleId: 'O1MInVXd_aoC', desc: 'يشرح علم تكوّن العادات وكيفية تغييرها.' },
  { id: 12, title: 'قوة الآن', author: 'إيكهارت تول', cat: 'self', price: 17, stock: 18, googleId: 'sQYqRCIhFAMC', desc: 'دليل للعيش في اللحظة الحاضرة.' },
  { id: 13, title: 'الأمير الصغير', author: 'أنطوان دو سانت-إكزوبيري', cat: 'kids', price: 12, stock: 30, googleId: 'CQYg20lTHtMC', desc: 'قصة خيالية عن أمير من كوكب آخر.' },
  { id: 14, title: 'شارلوت العنكبوت', author: 'إي. بي. وايت', cat: 'kids', price: 14, stock: 22, googleId: 'pylJbfNIwoIC', desc: 'قصة صداقة بين فتاة وخنزير وعنكبوت.' },
  { id: 15, title: 'مغامرات توم سوير', author: 'مارك توين', cat: 'kids', price: 13, stock: 16, googleId: 'Mpt8gPhOnw0C', desc: 'مغامرات الصبي توم سوير على ضفاف نهر المسيسيبي.' },
  { id: 16, title: 'قصص قصيرة للأطفال', author: 'مؤسسة كتب الأطفال', cat: 'kids', price: 10, stock: 40, googleId: 'UsLAbXE1wfsC', desc: 'مجموعة قصص قصيرة باللغة الإنجليزية من مؤسسة كتب الأطفال.' },
  { id: 17, title: 'بغداد: مدينة السلام ومدينة الدم', author: 'جاستن ماروزي', cat: 'history', price: 27, stock: 7, googleId: 'n8m7AgAAQBAJ', desc: 'تاريخ بغداد عبر ثلاثة عشر قرناً من التحولات والصراعات.' },
  { id: 18, title: 'تاريخ الإمبراطورية العثمانية', author: 'دوغلاس هوارد', cat: 'history', price: 29, stock: 5, googleId: 'Vy-YDQAAQBAJ', desc: 'تاريخ الإمبراطورية العثمانية من نشأتها حتى تفككها.' },
  { id: 19, title: 'الحرب العالمية الثانية', author: 'أنتوني بيفر', cat: 'history', price: 31, stock: 3, googleId: 'u0TbaPWrOO4C', desc: 'عرض تاريخي لأحداث الحرب العالمية الثانية وجبهاتها وشخصياتها.' },
  { id: 20, title: 'تاريخ الشعوب العربية', author: 'ألبرت حوراني', cat: 'history', price: 25, stock: 10, googleId: 'egbOb0mewz4C', desc: 'سرد تاريخي للشعوب العربية وتحولاتها عبر القرون.' },
  { id: 21, title: 'القرآن الكريم، رواية حفص', author: 'مركز تفسير', cat: 'religion', price: 12, stock: 50, googleId: 'EL_1EQAAQBAJ', desc: 'نسخة رقمية بالرسم العثماني، وتفاصيل الطبعة الورقية تحتاج إلى تأكيد.' },
  { id: 22, title: 'السيرة النبوية', author: 'ابن هشام', cat: 'religion', price: 23, stock: 9, googleId: 'rRn_EQAAQBAJ', desc: 'سيرة النبي محمد ﷺ.' },
  { id: 23, title: 'إحياء علوم الدين', author: 'أبو حامد الغزالي', cat: 'religion', price: 21, stock: 6, googleId: 'Gs7ejwEACAAJ', desc: 'كتاب في تهذيب النفس والعبادات وآداب الحياة.' },
  { id: 24, title: 'البداية والنهاية', author: 'ابن كثير', cat: 'religion', price: 35, stock: 2, googleId: '8pjbEAAAQBAJ', desc: 'مصنّف تاريخي يتناول أخبار الأمم والأنبياء وأحداث التاريخ الإسلامي.' }
];

function catName(id) { return (CATEGORIES.find(category => category.id === id) || {}).name || id; }
function bookById(id) { return BOOKS.find(book => book.id === Number(id)); }
function cartGet() { try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; } }
function cartSave(cart) { localStorage.setItem('cart', JSON.stringify(cart)); }
function cartCount() { return cartGet().reduce((total, item) => total + item.qty, 0); }
function cartTotal() {
  return cartGet().reduce((total, item) => {
    const book = bookById(item.id);
    return total + (book ? Number(item.unitPrice ?? book.price) * item.qty : 0);
  }, 0);
}
