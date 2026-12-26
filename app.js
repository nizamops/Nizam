// ============================================================
// app.js - كامل منطق التطبيق (نسخة مع Realtime Sync & Shift History)
// ============================================================

// ============================================================
// استيراد الـ supabaseClient من window
// ============================================================
let supabaseClient = window.supabaseClient;

if (!supabaseClient) {
    console.error('supabaseClient is not defined! Check config.js loading order.');
    document.addEventListener('DOMContentLoaded', function() {
        const errEl = document.getElementById('setupError');
        if (errEl) errEl.textContent = 'خطأ في تحميل الاتصال بقاعدة البيانات. تأكد من اتصال الإنترنت.';
    });
} else {
    console.log('supabaseClient is ready in app.js');
}

// ============================================================
// TRANSLATIONS - النسخة الكاملة
// ============================================================
let currentLang = 'ar';

const translations = {
    ar: {
        'platepro': 'Nizam - نظام',
        'welcome': 'مرحباً بك',
        'business_code': 'كود النشاط التجاري',
        'continue': 'متابعة',
        'back': 'رجوع',
        'save': 'حفظ',
        'cancel': 'إلغاء',
        'close': 'إغلاق',
        'delete': 'حذف',
        'edit': 'تعديل',
        'add': 'إضافة',
        'today_performance': 'أداء اليوم',
        'today_revenue': 'إيراد اليوم',
        'active_orders': 'الطلبات النشطة',
        'occupied_tables': 'طاولات مشغولة',
        'available_tables': 'طاولات متاحة',
        'quick_actions': 'إجراءات سريعة',
        'add_expense': 'إضافة مصروف',
        'close_shift': 'إقفال الشيفت',
        'open_new_shift': 'فتح شيفت جديد',
        'scan_order': 'امسح واطلب من مكانك',
        'all': 'الكل',
        'cart': 'سلة الطلبات',
        'empty_cart': 'السلة فارغة',
        'subtotal': 'المجموع',
        'service_fee': 'رسوم الخدمة',
        'vat': 'ضريبة القيمة المضافة',
        'total': 'الإجمالي',
        'confirm_order': 'تأكيد الطلب',
        'pending': '⏳ قيد الانتظار',
        'preparing': 'قيد التحضير',
        'ready': 'جاهز للتسليم',
        'paid': 'مدفوع',
        'cancelled': 'ملغي',
        'order': 'طلب',
        'table': 'طاولة',
        'print_receipt': 'طباعة الوصل',
        'print': 'طباعة',
        'payment': 'الدفع',
        'select_payment': 'اختر طريقة الدفع',
        'available': 'متاحة',
        'occupied': 'مشغولة',
        'reserved': 'محجوزة',
        'active': 'نشط',
        'inactive': 'موقف',
        'waiter': 'نادل',
        'chef': 'طباخ',
        'cashier': 'كاشير',
        'admin': 'أدمن',
        'settings': 'الإعدادات',
        'appearance': 'المظهر',
        'dark': 'داكن',
        'light': 'فاتح',
        'logo': 'الشعار',
        'fees': 'الرسوم والضرائب',
        'service_fee_label': 'رسوم الخدمة',
        'vat_label': 'ضريبة القيمة المضافة (VAT)',
        'payment_methods': 'طرق الدفع',
        'employees': 'الموظفين',
        'switch_business': 'تبديل النشاط',
        'edit_fees': 'تعديل الرسوم',
        'edit_logo': 'تعديل الشعار',
        'no_logo': 'لا يوجد شعار',
        'remove_logo': 'حذف الشعار',
        'save_logo': 'حفظ الشعار',
        'upload_logo': 'اختر صورة الشعار',
        'menu': 'المنيو',
        'manage_menu': 'إدارة المنيو',
        'add_item': 'إضافة صنف',
        'add_category': 'إضافة تصنيف',
        'item_name': 'اسم الصنف',
        'item_price': 'السعر',
        'item_desc': 'الوصف',
        'item_image': 'صورة الصنف',
        'category': 'التصنيف',
        'no_items': 'مفيش أصناف',
        'no_categories': 'مفيش تصنيفات',
        'no_employees': 'مفيش موظفين',
        'qr_code': 'طلب من العميل',
        'qr_label': 'QR Code الطاولات',
        'qr_sub': 'امسح للطلب من المنيو مباشرة',
        'show_qr': 'عرض QR',
        'download_qr': 'تحميل QR',
        'scan_qr': 'امسح الكود لفتح منيو العميل',
        'expense_desc': 'الوصف',
        'expense_amount': 'المبلغ',
        'add_expense_title': 'إضافة مصروف',
        'close_shift_title': 'تأكيد إقفال الشيفت',
        'shift_revenue': 'الإيراد',
        'shift_expenses': 'المصروفات',
        'today_expenses': 'مصروفات اليوم',
        'no_expenses': 'لا يوجد مصروفات في هذا الشيفت',
        'shift_profit': 'الصافي',
        'confirm_close': 'تأكيد الإقفال',
        'no_open_shift': 'لا يوجد شيفت مفتوح',
        'permissions': 'الصلاحيات',
        'perm_dashboard': 'الرئيسية',
        'perm_tables': 'الطاولات',
        'perm_orders': 'الطلبات',
        'perm_menu': 'المنيو',
        'perm_settings': 'الإعدادات',
        'perm_create_orders': 'إنشاء طلبات',
        'perm_add_expense': 'إضافة مصروف',
        'perm_delete_expense': 'مسح المصروف',
        'perm_delivery_cash': 'جرد كاش الدليفري',
        'perm_close_shift': 'إقفال الشيفت',
        'perm_print_receipt': 'طباعة الفواتير',
        'perm_manage_menu': 'إدارة المنيو',
        'perm_view_revenue': 'مشاهدة الإيراد',
        'perm_view_expenses': 'مشاهدة المصروفات',
        'employee_name': 'الاسم',
        'employee_pin': 'PIN (4 أرقام)',
        'employee_role': 'الدور',
        'add_employee': 'إضافة موظف',
        'edit_employee': 'تعديل موظف',
        'payment_method_name': 'اسم طريقة الدفع',
        'payment_method_icon': 'الأيقونة',
        'add_payment_method': 'إضافة طريقة دفع',
        'edit_payment_method': 'تعديل طريقة دفع',
        'cash': 'كاش',
        'card': 'بطاقة',
        'wallet': 'محفظة',
        'mobile_wallet': 'محفظة إلكترونية',
        'bank_transfer': 'تحويل بنكي',
        'category_name': 'اسم التصنيف',
        'category_icon': 'الأيقونة',
        'add_category_title': 'إضافة تصنيف',
        'order_created': 'تم إنشاء الطلب بنجاح!',
        'order_updated': 'تم تحديث حالة الطلب',
        'payment_success': 'تم الدفع بنجاح!',
        'payment_failed': 'فشل الدفع',
        'expense_added': 'تم تسجيل المصروف',
        'shift_closed': 'تم إقفال الشيفت',
        'shift_close_failed': 'فشل إقفال الشيفت',
        'item_added': 'تم إضافة الصنف',
        'item_updated': 'تم تحديث الصنف',
        'item_deleted': 'تم حذف الصنف',
        'category_added': 'تم إضافة التصنيف',
        'payment_method_added': 'تم إضافة طريقة الدفع',
        'employee_added': 'تم إضافة الموظف',
        'employee_updated': 'تم تحديث الموظف',
        'employee_deleted': 'تم حذف الموظف',
        'logo_saved': 'تم حفظ الشعار',
        'logo_deleted': 'تم حذف الشعار',
        'fees_saved': 'تم حفظ الإعدادات',
        'error_general': 'حدث خطأ، حاول تاني',
        'error_connection': 'حصل خطأ في الاتصال',
        'error_invalid_code': 'كود النشاط غير صحيح',
        'error_invalid_pin': 'PIN غير صحيح',
        'error_no_items': 'أضف صنف واحد على الأقل',
        'error_no_tables': 'مفيش طاولات متاحة',
        'error_permission': 'ليس لديك صلاحية',
        'error_upload': 'فشل رفع الصورة',
        'recent_orders': 'آخر الطلبات',
        'order_details': 'تفاصيل الطلب',
        'tables': 'الطاولات',
        'kitchen': 'الأوردرات',
        'kitchen_orders': 'الأوردرات النشطة',
        'no_kitchen_orders': 'مفيش أوردرات نشطة',
        'items': 'أصناف',
        'more': 'أكثر',
        'ready_to_serve': 'جاهز للتسليم',
        'dashboard': 'الرئيسية',
        'activate': 'تفعيل',
        'qr_generated': 'تم توليد QR Code',
        'start_preparing': 'بدء التحضير',
        'ready_for_delivery': 'جاهز للتسليم',
        'deliver': 'تسليم',
        'delivered': 'تم التوصيل',
        'chef_view': 'عرض المطبخ',
        'persons': 'أشخاص',
        'manage_tables': 'إدارة الطاولات',
        'add_table': 'إضافة طاولة',
        'edit_table': 'تعديل طاولة',
        'delete_table': 'حذف طاولة',
        'no_tables': 'مفيش طاولات',
        'table_added': 'تم إضافة الطاولة',
        'table_updated': 'تم تحديث الطاولة',
        'table_deleted': 'تم حذف الطاولة',
        'delete_table_confirm': 'متأكد من حذف الطاولة؟',
        'shift_history': 'سجل الشيفتات',
        'no_shift_history': 'مفيش شيفتات مقفولة',
        'preparing_started': 'جاري التحضير...',
        'order_ready_notification': 'الطلب جاهز! إشعار للويتر',
        'order_delivered': 'تم توصيل الطلب للعميل',
        'table_number': 'رقم الطاولة',
        'capacity': 'السعة (أشخاص)',
        'status': 'الحالة',
        'device_activated': 'تم تفعيل الجهاز بنجاح',
        'item_added_to_order': 'تم إضافة {name}',
        'item_note_placeholder': 'ملاحظة (مثال: من غير سكر)',
        'loading': 'جاري التحميل...',
        'default_item': 'صنف',
        'no_open_shift': 'لا يوجد شيفت مفتوح',
        'orders': 'الطلبات',
        'generate': 'توليد',
        'shift_open': 'شيفت مفتوح',
        'shift_closed': 'شيفت مقفول',
        'menu_categories': 'التصنيفات'
    },
    en: {
        'platepro': 'Nizam - نظام',
        'welcome': 'Welcome',
        'business_code': 'Business Code',
        'continue': 'Continue',
        'back': 'Back',
        'save': 'Save',
        'cancel': 'Cancel',
        'close': 'Close',
        'delete': 'Delete',
        'edit': 'Edit',
        'add': 'Add',
        'today_performance': 'Today\'s Performance',
        'today_revenue': 'Today\'s Revenue',
        'active_orders': 'Active Orders',
        'occupied_tables': 'Occupied Tables',
        'available_tables': 'Available Tables',
        'quick_actions': 'Quick Actions',
        'add_expense': 'Add Expense',
        'close_shift': 'Close Shift',
        'open_new_shift': 'Open New Shift',
        'scan_order': 'Scan & Order from your table',
        'all': 'All',
        'cart': 'Cart',
        'empty_cart': 'Cart is empty',
        'subtotal': 'Subtotal',
        'service_fee': 'Service Fee',
        'vat': 'VAT',
        'total': 'Total',
        'confirm_order': 'Confirm Order',
        'pending': '⏳ Pending',
        'preparing': 'Preparing',
        'ready': 'Ready for Delivery',
        'paid': 'Paid',
        'cancelled': 'Cancelled',
        'order': 'Order',
        'table': 'Table',
        'print_receipt': 'Print Receipt',
        'print': 'Print',
        'payment': 'Payment',
        'select_payment': 'Select Payment Method',
        'available': 'Available',
        'occupied': 'Occupied',
        'reserved': 'Reserved',
        'active': 'Active',
        'inactive': 'Inactive',
        'waiter': 'Waiter',
        'chef': 'Chef',
        'cashier': 'Cashier',
        'admin': 'Admin',
        'settings': 'Settings',
        'appearance': 'Appearance',
        'dark': 'Dark',
        'light': 'Light',
        'logo': 'Logo',
        'fees': 'Fees & Taxes',
        'service_fee_label': 'Service Fee',
        'vat_label': 'VAT',
        'payment_methods': 'Payment Methods',
        'employees': 'Employees',
        'switch_business': 'Switch Business',
        'edit_fees': 'Edit Fees',
        'edit_logo': 'Edit Logo',
        'no_logo': 'No Logo',
        'remove_logo': 'Remove Logo',
        'save_logo': 'Save Logo',
        'upload_logo': 'Upload Logo Image',
        'menu': 'Menu',
        'manage_menu': 'Manage Menu',
        'add_item': 'Add Item',
        'add_category': 'Add Category',
        'item_name': 'Item Name',
        'item_price': 'Price',
        'item_desc': 'Description',
        'item_image': 'Item Image',
        'category': 'Category',
        'no_items': 'No items',
        'no_categories': 'No categories',
        'no_employees': 'No employees',
        'qr_code': 'Customer Order',
        'qr_label': 'Tables QR Code',
        'qr_sub': 'Scan to order directly from menu',
        'show_qr': 'Show QR',
        'download_qr': 'Download QR',
        'scan_qr': 'Scan code to open customer menu',
        'expense_desc': 'Description',
        'expense_amount': 'Amount',
        'add_expense_title': 'Add Expense',
        'close_shift_title': 'Confirm Close Shift',
        'shift_revenue': 'Revenue',
        'shift_expenses': 'Expenses',
        'today_expenses': 'Today\'s Expenses',
        'no_expenses': 'No expenses recorded this shift',
        'shift_profit': 'Net Profit',
        'confirm_close': 'Confirm Close',
        'no_open_shift': 'No open shift',
        'permissions': 'Permissions',
        'perm_dashboard': 'Dashboard',
        'perm_tables': 'Tables',
        'perm_orders': 'Orders',
        'perm_menu': 'Menu',
        'perm_settings': 'Settings',
        'perm_create_orders': 'Create Orders',
        'perm_add_expense': 'Add Expense',
        'perm_delete_expense': 'Delete Expense',
        'perm_delivery_cash': 'Count Delivery Cash',
        'perm_close_shift': 'Close Shift',
        'perm_print_receipt': 'Print Receipt',
        'perm_manage_menu': 'Manage Menu',
        'perm_view_revenue': 'View Revenue',
        'perm_view_expenses': 'View Expenses',
        'employee_name': 'Name',
        'employee_pin': 'PIN (4 digits)',
        'employee_role': 'Role',
        'add_employee': 'Add Employee',
        'edit_employee': 'Edit Employee',
        'payment_method_name': 'Payment Method Name',
        'payment_method_icon': 'Icon',
        'add_payment_method': 'Add Payment Method',
        'edit_payment_method': 'Edit Payment Method',
        'cash': 'Cash',
        'card': 'Card',
        'wallet': 'Wallet',
        'mobile_wallet': 'Mobile Wallet',
        'bank_transfer': 'Bank Transfer',
        'category_name': 'Category Name',
        'category_icon': 'Icon',
        'add_category_title': 'Add Category',
        'order_created': 'Order created successfully!',
        'order_updated': 'Order status updated',
        'payment_success': 'Payment successful!',
        'payment_failed': 'Payment failed',
        'expense_added': 'Expense recorded',
        'shift_closed': 'Shift closed',
        'shift_close_failed': 'Failed to close shift',
        'item_added': 'Item added',
        'item_updated': 'Item updated',
        'item_deleted': 'Item deleted',
        'category_added': 'Category added',
        'payment_method_added': 'Payment method added',
        'employee_added': 'Employee added',
        'employee_updated': 'Employee updated',
        'employee_deleted': 'Employee deleted',
        'logo_saved': 'Logo saved',
        'logo_deleted': 'Logo deleted',
        'fees_saved': 'Settings saved',
        'error_general': 'An error occurred, please try again',
        'error_connection': 'Connection error',
        'error_invalid_code': 'Invalid business code',
        'error_invalid_pin': 'Incorrect PIN',
        'error_no_items': 'Add at least one item',
        'error_no_tables': 'No tables available',
        'error_permission': 'You don\'t have permission',
        'error_upload': 'Image upload failed',
        'recent_orders': 'Recent Orders',
        'order_details': 'Order Details',
        'tables': 'Tables',
        'kitchen': 'Orders',
        'kitchen_orders': 'Active Orders',
        'no_kitchen_orders': 'No active orders',
        'items': 'items',
        'more': 'more',
        'ready_to_serve': 'Ready to Serve',
        'dashboard': 'Dashboard',
        'activate': 'Activate',
        'qr_generated': 'QR Code generated',
        'start_preparing': 'Start Preparing',
        'ready_for_delivery': 'Ready for Delivery',
        'deliver': 'Deliver',
        'delivered': 'Delivered',
        'chef_view': 'Kitchen View',
        'persons': 'persons',
        'manage_tables': 'Manage Tables',
        'add_table': 'Add Table',
        'edit_table': 'Edit Table',
        'delete_table': 'Delete Table',
        'no_tables': 'No tables',
        'table_added': 'Table added',
        'table_updated': 'Table updated',
        'table_deleted': 'Table deleted',
        'delete_table_confirm': 'Delete this table?',
        'shift_history': 'Shift History',
        'no_shift_history': 'No closed shifts',
        'preparing_started': 'Preparing...',
        'order_ready_notification': 'Order ready! Notifying waiter',
        'order_delivered': 'Order delivered to customer',
        'table_number': 'Table Number',
        'capacity': 'Capacity (persons)',
        'status': 'Status',
        'device_activated': 'Device activated successfully',
        'item_added_to_order': '{name} added',
        'item_note_placeholder': 'Note (e.g. no sugar)',
        'loading': 'Loading...',
        'default_item': 'Item',
        'no_open_shift': 'No open shift',
        'orders': 'Orders',
        'generate': 'Generate',
        'shift_open': 'Shift Open',
        'shift_closed': 'Shift Closed',
        'menu_categories': 'Categories'
    }
};

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
    document.getElementById('langToggleLabel').textContent = currentLang === 'ar' ? 'English' : 'العربية';
    applyTranslations();
}

function t(key, replace = null) {
    let text = translations[currentLang][key] || escapeHtml(key);
    if (replace) {
        for (const [k, v] of Object.entries(replace)) {
            text = text.replace(`{${k}}`, v);
        }
    }
    return text;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (key) {
            const translation = t(key);
            if (translation && translation !== key) {
                el.textContent = translation;
            }
        }
    });
    renderDashboard();
    renderTables();
    renderKitchenOrders();
    renderMenuView();
    renderSettings();
    updateShiftIndicator();
    renderReservationsView(); updateRsvBadge(); if (rsvPopupTable) renderRsvPopup();
}

// ============================================================
// FEES STATE
// ============================================================
let serviceFeePercent = 10;
let vatPercent = 14;
let businessLogo = null;

function loadFeesSettings() {
    const b = business || customerBusiness;
    if (b) {
        serviceFeePercent = Number(b.service_fee_percent ?? 10);
        vatPercent = Number(b.vat_percent ?? 14);
        OfflineSync.setContext({ fees: { service: serviceFeePercent, vat: vatPercent } });
    }
}

async function saveFeesSettings() {
    if (!requireOnline()) return;
    const serviceInput = document.getElementById('serviceFeeInput');
    const vatInput = document.getElementById('vatInput');
    const errEl = document.getElementById('feesError');

    const service = parseFloat(serviceInput.value);
    const vat = parseFloat(vatInput.value);

    if (isNaN(service) || service < 0 || service > 100) { errEl.textContent = t('error_general'); return; }
    if (isNaN(vat) || vat < 0 || vat > 100) { errEl.textContent = t('error_general'); return; }

    const { error: feeErr } = await supabaseClient.from('businesses').update({ service_fee_percent: service, vat_percent: vat }).eq('id', business.id);
    if (feeErr) { errEl.textContent = t('error_permission'); return; }
    serviceFeePercent = service; vatPercent = vat;
    business.service_fee_percent = service; business.vat_percent = vat;

    closeSheet('settingsFeesOverlay');
    showToast(t('fees_saved'), 'success');
    renderSettings();
    updateCustomerCartUI();
}

function openFeesSettings() {
    document.getElementById('serviceFeeInput').value = serviceFeePercent;
    document.getElementById('vatInput').value = vatPercent;
    document.getElementById('feesError').textContent = '';
    openSheet('settingsFeesOverlay');
}

// ============================================================
// LOGO & BRAND MANAGEMENT (الشعار + ألوان الهوية + الخط)
// ============================================================
Brand.init();
let brandSaved = null;   // الهوية المحفوظة: { on, p, s, a, ex, font, logo, bg }
let brandDraft = null;   // مسودة أثناء التعديل في الشاشة
const BRAND_GOLD = ['#e5a91c', '#c7931c', '#e6c84f'];

function loadLogo() {
    brandSaved = Brand.load();
    let legacy = null;
    try { legacy = localStorage.getItem('platepro_logo'); } catch (e) {}
    businessLogo = (brandSaved && brandSaved.logo) || legacy || null;
    Brand.apply(brandSaved);
    updateLogoUI();
}

function updateLogoUI() {
    const container = document.getElementById('bizLogoContainer');
    const customerContainer = document.getElementById('customerLogoContainer');
    const html = businessLogo ? `<img src="${safeImg(businessLogo)}" class="logo-img" alt="Logo">` : '';
    if (container) container.innerHTML = html;
    if (customerContainer) customerContainer.innerHTML = html;
}

// ---- مزامنة الهوية مع السيرفر (عشان تظهر على كل الأجهزة وصفحة العميل) ----
async function brandPushRemote() {
    if (!brandSaved || !navigator.onLine || !currentUser || !business || !supabaseClient || !hasPermission('settings')) return;
    const { error } = await supabaseClient.from('businesses').update({ brand: brandSaved }).eq('id', business.id);
    if (error) showToast(t('brand_sync_fail'), 'error');
}
async function brandPullRemote(ref) {
    if (!ref || !supabaseClient || !navigator.onLine) return false;
    try {
        const d = Brand.validate(await rpc('brand_get', { p_ref: ref }));
        if (!d) return false;
        brandSaved = d; Brand.store(d);
        if (d.logo) { businessLogo = d.logo; try { localStorage.setItem('platepro_logo', d.logo); } catch (e) {} }
        Brand.apply(d); updateLogoUI();
        return true;
    } catch (e) { return false; }
}
// بعد دخول الموظف: نسحب الهوية، ولو السيرفر ماعندوش هوية والجهاز عنده واحدة نرفعها مرة واحدة
async function brandSyncAfterLogin() {
    const got = await brandPullRemote(business && business.code);
    if (!got && brandSaved && hasPermission('settings')) brandPushRemote();
    else if (!got && !brandSaved && businessLogo && hasPermission('settings')) {
        brandSaved = Brand.validate({ on: false, font: 'cairo', logo: businessLogo }); Brand.store(brandSaved); brandPushRemote();
    }
    if (got) renderSettings();
}

// ---- شاشة تعديل الشعار ----
function brandReadDraftFromSheet() {
    brandDraft.on = document.getElementById('autoThemeFromLogo').checked;
    brandDraft.p = document.getElementById('brandP').value;
    brandDraft.s = document.getElementById('brandS').value;
    brandDraft.a = document.getElementById('brandA').value;
    brandDraft.font = document.getElementById('brandFont').value;
}
function brandPreview() {
    if (!brandDraft) return;
    brandReadDraftFromSheet();
    document.getElementById('brandOptions').hidden = !brandDraft.on;
    const f = Brand.FONTS[brandDraft.font] || Brand.FONTS.cairo;
    document.getElementById('brandFontSample').style.fontFamily = "'" + f.fam + "','Cairo',sans-serif";
    Brand.apply(Brand.validate(brandDraft));
    // تأكيد إن ملف الخط اتحمّل فعلاً، وإلا نقول للمستخدم بوضوح
    const fe = document.getElementById('logoError');
    if (brandDraft.font !== 'cairo' && document.fonts && document.fonts.load) {
        const want = brandDraft.font;
        Promise.all([document.fonts.load("700 16px '" + f.fam + "'", 'نظام'), document.fonts.load("700 16px '" + f.fam + "'", 'Nizam')])
            .then(r => { if (brandDraft && brandDraft.font === want) fe.textContent = (r[0].length || r[1].length) ? '' : t('brand_font_missing'); })
            .catch(() => {});
    } else if (fe && fe.textContent === t('brand_font_missing')) fe.textContent = '';
}
function brandSyncSheet() {
    const prev = document.getElementById('logoPreview'), img = document.getElementById('logoPreviewImg');
    if (brandDraft.logo) { img.src = safeImg(brandDraft.logo); prev.style.display = 'block'; } else { img.removeAttribute('src'); prev.style.display = 'none'; }
    document.getElementById('removeLogoBtn').style.display = brandDraft.logo ? 'inline-flex' : 'none';
    document.getElementById('autoThemeFromLogo').checked = !!brandDraft.on;
    document.getElementById('brandP').value = brandDraft.p;
    document.getElementById('brandS').value = brandDraft.s;
    document.getElementById('brandA').value = brandDraft.a;
    document.getElementById('brandFont').value = brandDraft.font;
    brandPreview();
}
function openLogoSettings() {
    brandDraft = Object.assign({ on: !brandSaved, font: 'cairo', p: BRAND_GOLD[0], s: BRAND_GOLD[1], a: BRAND_GOLD[2] }, brandSaved || {});
    if (!brandDraft.logo && businessLogo) brandDraft.logo = businessLogo;
    document.getElementById('logoInput').value = '';
    document.getElementById('logoError').textContent = '';
    brandSyncSheet();
    openSheet('settingsLogoOverlay');
}
function brandResetColors() {
    if (!brandDraft) return;
    const use = c => { brandDraft.p = c[0]; brandDraft.s = c[1]; brandDraft.a = c[2]; brandSyncSheet(); };
    if (brandDraft.ex) use(brandDraft.ex);
    else if (brandDraft.logo) Brand.colorsFromUrl(brandDraft.logo).then(r => { brandDraft.ex = r.colors; use(r.colors); }).catch(() => use(BRAND_GOLD));
    else use(BRAND_GOLD);
}
// أي قفل للشاشة من غير حفظ = رجوع للهوية المحفوظة (إلغاء المعاينة)
(function () {
    const orig = closeSheet;
    closeSheet = function (id) {
        if (id === 'settingsLogoOverlay') { Brand.apply(brandSaved); brandDraft = null; }
        if (id === 'tableOverlay') _extDraft = null;
        return orig.apply(this, arguments);
    };
})();

document.addEventListener('DOMContentLoaded', function() {
    const fontSel = document.getElementById('brandFont');
    if (fontSel) {
        fontSel.innerHTML = Object.keys(Brand.FONTS).map(k => `<option value="${k}">${Brand.FONTS[k].label}</option>`).join('');
        fontSel.addEventListener('change', brandPreview);
        ['brandP', 'brandS', 'brandA'].forEach(id => document.getElementById(id).addEventListener('input', brandPreview));
        document.getElementById('autoThemeFromLogo').addEventListener('change', brandPreview);
    }

    const logoInput = document.getElementById('logoInput');
    if (logoInput) {
        logoInput.addEventListener('change', async function(e) {
            const file = e.target.files[0];
            if (!file || !brandDraft) return;
            const errEl = document.getElementById('logoError');
            errEl.textContent = '';
            try {
                const r = await Brand.processFile(file);   // قص الهوامش + تصغير + استخراج الألوان
                brandDraft.logo = r.dataUrl; brandDraft.bg = r.bg || undefined; brandDraft.ex = r.colors;
                if (document.getElementById('autoThemeFromLogo').checked) { brandDraft.p = r.colors[0]; brandDraft.s = r.colors[1]; brandDraft.a = r.colors[2]; }
                brandSyncSheet();
            } catch (err) { errEl.textContent = t('error_upload'); }
        });
    }

    const menuImageInput = document.getElementById('menuItemImageInput');
    if (menuImageInput) {
        menuImageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new SafeImageReader();
                reader.onload = function(event) {
                    document.getElementById('menuItemImagePreviewImg').src = event.target.result;
                    document.getElementById('menuItemImagePreview').style.display = 'block';
                    document.getElementById('menuItemImageData').value = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }
});

function saveLogo() {
    const errEl = document.getElementById('logoError');
    errEl.textContent = '';
    if (!brandDraft) return;
    brandReadDraftFromSheet();
    const nb = Brand.validate(brandDraft);
    if (!nb) { errEl.textContent = t('error_general'); return; }
    const logoChanged = (nb.logo || null) !== (businessLogo || null);
    brandSaved = nb;
    businessLogo = nb.logo || null;
    try { if (businessLogo) localStorage.setItem('platepro_logo', businessLogo); else localStorage.removeItem('platepro_logo'); } catch (e) {}
    Brand.store(nb);
    Brand.apply(nb);
    if (logoChanged) rsvSyncLogo(businessLogo);
    updateLogoUI();
    brandPushRemote();
    closeSheet('settingsLogoOverlay');
    showToast(t('logo_saved'), 'success');
    renderSettings();
}

function removeLogo() {
    if (!confirm(t('remove_logo') + '؟')) return;
    businessLogo = null;
    try { localStorage.removeItem('platepro_logo'); } catch (e) {}
    if (brandDraft) { delete brandDraft.logo; delete brandDraft.bg; }
    if (brandSaved) { delete brandSaved.logo; delete brandSaved.bg; Brand.store(brandSaved); Brand.apply(brandSaved); brandPushRemote(); }
    rsvSyncLogo(null);
    updateLogoUI();
    document.getElementById('logoPreview').style.display = 'none';
    document.getElementById('removeLogoBtn').style.display = 'none';
    document.getElementById('logoInput').value = '';
    showToast(t('logo_deleted'), 'success');
    renderSettings();
}

// ============================================================
// THEME SYSTEM
// ============================================================
function toggleTheme() {
    const currentTheme = localStorage.getItem('platepro_theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
}

function applyTheme(theme) {
    if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('platepro_theme', 'light');
    } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('platepro_theme', 'dark');
    }
    updateThemeToggle();
}

function loadTheme() {
    const saved = localStorage.getItem('platepro_theme') || 'dark';
    applyTheme(saved);
}

function updateThemeToggle() {
    const currentTheme = localStorage.getItem('platepro_theme') || 'dark';
    const toggle = document.getElementById('themeToggle');
    const label = document.getElementById('themeToggleLabel');
    if (toggle) {
        toggle.classList.toggle('active', currentTheme === 'light');
    }
    if (label) {
        label.textContent = currentTheme === 'dark' ? t('dark') : t('light');
    }
}

// ============================================================
// STATE
// ============================================================
let business = null;
let deviceRecord = null;
let currentUser = null;
let tables = [];
let orders = {};
let menuItems = [];
let menuCategories = [];
let employees = [];
let paymentMethods = [];
let currentShift = null;
let shiftManuallyClosed = false;
let _orderItems = [];
let selectedPaymentMethod = null;
let orderStatus = {};
let qrGenerated = false;
let editingTableId = null;
let realtimeSubscription = null;
let shiftFilter = 'daily';

// ============================================================
// CUSTOMER PAGE STATE
// ============================================================
let customerCart = [];
let customerBusiness = null;
let customerMenuItems = [];
let customerCategories = [];
let currentCustomerFilter = 'all';
let customerBusinessId = null;

// ============================================================
// UTILITIES
// ============================================================
function showToast(msg, type = 'success') {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast ' + type;
    el.style.display = 'block';
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.display = 'none'; }, 2800);
}

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function openSheet(id) { document.getElementById(id).classList.add('show'); }

function closeSheet(id) { document.getElementById(id).classList.remove('show'); }

function navigateTo(viewId) {
    if (viewId === 'view-qr' && !planHas('qr_ordering')) { showToast(PLAN_MSG.qr, 'error'); return; }
    if (viewId === 'view-reservations' && !planHas('reservations')) { showToast('الحجز الأونلاين غير متاح في باقتك — تواصل مع الإدارة للترقية', 'error'); return; }
    if (currentUser && currentUser.type !== 'owner') {
        const perms = currentUser.permissions || {};
        const viewMap = {
            'view-dashboard': 'dashboard',
            'view-tables': 'tables',
            'view-kitchen': 'orders',
            'view-menu': 'menu',
            'view-settings': 'settings',
            'view-reservations': 'tables',
            'view-qr': 'dashboard',
            'view-shift-history': 'dashboard',
            'view-shift-detail': 'dashboard'
        };
        const permKey = viewMap[viewId];
        if (permKey && !hasPermission(permKey) && viewId !== 'view-qr' && viewId !== 'view-shift-history' && viewId !== 'view-shift-detail') {
            showToast(t('error_permission'), 'error');
            return;
        }
    }

    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === viewId));

    updateUIByPermissions();

    if (viewId === 'view-dashboard') renderDashboard();
    if (viewId === 'view-tables') renderTables();
    if (viewId === 'view-kitchen') renderKitchenOrders();
    if (viewId === 'view-menu') { renderMenuView(); renderMenuManagement(); }
    if (viewId === 'view-settings') renderSettings();
    if (viewId === 'view-qr') generateQRCodePage();
    if (viewId === 'view-reservations') { renderReservationsView(); loadReservations(true); }
    if (viewId === 'view-shift-history') renderShiftHistoryPage(shiftFilter);
}

function getDeviceId() {
    let id = localStorage.getItem('platepro_device_id');
    if (!id || !/^dev_[a-z0-9]{10,}$/.test(id)) {
        const a = new Uint8Array(16); crypto.getRandomValues(a);
        id = 'dev_' + Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
        localStorage.setItem('platepro_device_id', id);
    }
    return id;
}

function money(n) {
    return (Number(n) || 0).toLocaleString('ar-EG', { maximumFractionDigits: 2 });
}

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/[&<>"'`]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' }[c]));
}
function safeId(v) { const x = String(v ?? ''); return /^[A-Za-z0-9_-]{1,64}$/.test(x) ? x : ''; }
function safeIcon(v) { const x = String(v ?? ''); return /^fa-[a-z0-9-]{1,40}$/.test(x) ? x : 'fa-utensils'; }
function safeImg(u) {
    const x = String(u ?? '');
    if (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(x) && x.length < 400000) return x;
    return /^https:\/\/[^\s"'<>]+$/.test(x) ? x : '';
}
async function rpc(name, args) {
    const { data, error } = await supabaseClient.rpc(name, args || {});
    if (error) throw error;
    return data;
}
// قراءة الصور: نوع مسموح + حد حجم + إعادة رسم عبر canvas (بيشيل أي محتوى خبيث) + تصغير
class SafeImageReader {
    readAsDataURL(file) {
        const fail = () => { if (this.onerror) this.onerror(new Error('bad image')); };
        if (!file || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 3 * 1024 * 1024) { fail(); return; }
        const url = URL.createObjectURL(file), img = new Image();
        img.onload = () => {
            const k = Math.min(1, 512 / Math.max(img.width, img.height));
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            if (this.onload) this.onload({ target: { result: c.toDataURL('image/jpeg', 0.82) } });
        };
        img.onerror = () => { URL.revokeObjectURL(url); fail(); };
        img.src = url;
    }
}
// قفل تلقائي بعد 10 دقايق خمول
let _idleT;
function resetIdle() { clearTimeout(_idleT); if (currentUser) _idleT = setTimeout(lockApp, 10 * 60 * 1000); }
['click', 'keydown', 'touchstart'].forEach(ev => document.addEventListener(ev, resetIdle, { passive: true }));

// ============================================================
// HAMBURGER MENU
// ============================================================
function toggleHamburgerMenu() {
    const dropdown = document.getElementById('hamburgerDropdown');
    if (!dropdown) return;

    const isOpen = dropdown.classList.contains('show');
    if (isOpen) {
        closeHamburgerMenu();
        return;
    }

    // نحسب مكان الزر على الشاشة الفعلية ونمنع القائمة من الخروج برا حدود الشاشة
    const btn = document.querySelector('.hamburger-btn');
    if (btn) {
        const rect = btn.getBoundingClientRect();
        const margin = 10;
        const dropdownWidth = Math.min(200, window.innerWidth - margin * 2);

        let left = rect.left;
        // منع الخروج من الجهة اليمين
        if (left + dropdownWidth > window.innerWidth - margin) {
            left = window.innerWidth - margin - dropdownWidth;
        }
        // منع الخروج من الجهة الشمال
        if (left < margin) {
            left = margin;
        }

        let top = rect.bottom + 6;
        if (top + 250 > window.innerHeight) {
            top = Math.max(margin, rect.top - 6 - 250);
        }

        dropdown.style.left = left + 'px';
        dropdown.style.top = top + 'px';
    }

    dropdown.classList.add('show');
}

function closeHamburgerMenu() {
    const dropdown = document.getElementById('hamburgerDropdown');
    if (dropdown) {
        dropdown.classList.remove('show');
    }
}

window.addEventListener('resize', closeHamburgerMenu);

document.addEventListener('click', function(e) {
    const menu = document.querySelector('.hamburger-menu');
    if (menu && !menu.contains(e.target)) {
        closeHamburgerMenu();
    }
});

// ============================================================
// RING NOTIFICATION
// ============================================================
let audioContext = null;
let ringTimeout = null;

function initAudio() {
    try {
        audioContext = new(window.AudioContext || window.webkitAudioContext)();
        console.log('Audio initialized');
    } catch (e) {
        console.warn('Audio not supported');
    }
}

function playRingSound(type = 'new_order') {
    try {
        if (!audioContext) { initAudio(); }
        if (!audioContext) return;
        if (audioContext.state === 'suspended') { audioContext.resume(); }

        const now = audioContext.currentTime;

        if (type === 'new_order') {
            const frequencies = [800, 1000, 1200, 1000, 800];
            const durations = [0.15, 0.15, 0.15, 0.15, 0.2];
            let time = now;
            frequencies.forEach((freq, i) => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.connect(gain);
                gain.connect(audioContext.destination);
                osc.frequency.setValueAtTime(freq, time);
                gain.gain.setValueAtTime(0.25, time);
                gain.gain.exponentialRampToValueAtTime(0.001, time + durations[i]);
                osc.start(time);
                osc.stop(time + durations[i]);
                time += durations[i] + 0.05;
            });
            if (navigator.vibrate) { navigator.vibrate([200, 100, 200, 100, 200]); }
        } else if (type === 'order_ready') {
            const osc1 = audioContext.createOscillator();
            const gain1 = audioContext.createGain();
            osc1.connect(gain1);
            gain1.connect(audioContext.destination);
            osc1.frequency.setValueAtTime(1000, now);
            osc1.frequency.setValueAtTime(1200, now + 0.1);
            osc1.frequency.setValueAtTime(1000, now + 0.2);
            gain1.gain.setValueAtTime(0.3, now);
            gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
            osc1.start(now);
            osc1.stop(now + 0.3);

            setTimeout(() => {
                if (!audioContext) return;
                const now2 = audioContext.currentTime;
                const osc2 = audioContext.createOscillator();
                const gain2 = audioContext.createGain();
                osc2.connect(gain2);
                gain2.connect(audioContext.destination);
                osc2.frequency.setValueAtTime(1200, now2);
                osc2.frequency.setValueAtTime(1500, now2 + 0.1);
                osc2.frequency.setValueAtTime(1200, now2 + 0.2);
                gain2.gain.setValueAtTime(0.3, now2);
                gain2.gain.exponentialRampToValueAtTime(0.001, now2 + 0.3);
                osc2.start(now2);
                osc2.stop(now2 + 0.3);
            }, 400);
            if (navigator.vibrate) { navigator.vibrate([300, 150, 300]); }
        }
    } catch (e) {
        console.warn('Could not play sound:', e);
    }
}

function showRingNotification(title, message, type = 'new_order') {
    playRingSound(type);
    const el = document.getElementById('ringNotification');
    if (!el) {
        showToast(`${title}: ${message}`, 'info');
        return;
    }
    document.getElementById('ringTitle').textContent = title;
    document.getElementById('ringSub').textContent = message;
    el.classList.add('show');
    clearTimeout(ringTimeout);
    ringTimeout = setTimeout(() => { el.classList.remove('show'); }, 5000);
    el.onclick = function() { el.classList.remove('show');
        clearTimeout(ringTimeout); };
}

// ============================================================
// PERMISSIONS
// ============================================================
function hasPermission(perm) {
    if (!currentUser) return false;
    if (currentUser.type === 'owner') return true;

    // صلاحيات الفلوس: اختيار الأونر هو اللي بيمشي مهما كان الدور
    const own = currentUser.permissions || {};
    if (perm === 'delete_expense') return own[perm] === true;
    if (perm === 'delivery_cash') return currentUser.role === 'admin' || own[perm] === true;
    if (typeof own[perm] === 'boolean') return own[perm];

    if (currentUser.role === 'chef') {
        const chefPerms = ['orders', 'kitchen'];
        return chefPerms.includes(perm);
    }
    if (currentUser.role === 'waiter') {
        const waiterPerms = ['orders', 'tables', 'create_orders', 'print_receipt'];
        return waiterPerms.includes(perm);
    }
    if (currentUser.role === 'cashier') {
        const cashierPerms = ['dashboard', 'tables', 'orders', 'payment', 'add_expense', 'print_receipt', 'view_revenue', 'view_expenses'];
        return cashierPerms.includes(perm) || (currentUser.permissions && currentUser.permissions[perm] === true);
    }

    return currentUser.permissions && currentUser.permissions[perm] === true;
}

function updateUIByPermissions() {
    updateRsvMenu();
    const expenseBtn = document.getElementById('dashExpenseBtn');
    const closeShiftBtn = document.getElementById('dashCloseShiftBtn');
    const revenueCard = document.querySelector('.stat-card.revenue');

    if (expenseBtn) expenseBtn.style.display = hasPermission('add_expense') ? 'flex' : 'none';
    if (closeShiftBtn) closeShiftBtn.style.display = hasPermission('close_shift') ? 'flex' : 'none';

    if (revenueCard) {
        const canViewRevenue = hasPermission('view_revenue') || currentUser?.type === 'owner';
        revenueCard.style.display = canViewRevenue ? 'block' : 'none';
    }

    const menuManageBtns = document.querySelectorAll('#view-menu .btn-primary, #view-menu .btn-outline');
    menuManageBtns.forEach(btn => {
        btn.style.display = hasPermission('manage_menu') ? 'inline-flex' : 'none';
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
        const view = btn.dataset.view;
        const viewMap = {
            'view-dashboard': 'dashboard',
            'view-tables': 'tables',
            'view-kitchen': 'orders',
            'view-menu': 'menu',
            'view-settings': 'settings'
        };
        const permKey = viewMap[view];
        if (permKey) {
            btn.style.display = hasPermission(permKey) ? 'flex' : 'none';
        }
    });

    const qrBtn = document.querySelector('[onclick*="view-qr"]');
    if (qrBtn) {
        qrBtn.style.display = (hasPermission('dashboard') && planHas('qr_ordering')) ? 'flex' : 'none';
    }
}

async function openNewShift() {
    shiftManuallyClosed = false;
    await loadOrOpenShift();
    updateShiftIndicator();
    renderDashboard();
    renderSettings();
    if (currentShift && !currentShift.id.toString().startsWith('temp_')) {
        showToast('تم فتح شيفت جديد', 'success');
    }
}

// ============================================================
// SHIFT INDICATOR
// ============================================================
// ---------- وردية الموظف (متاحة لكل الموظفين) ----------
function ensureWardiyaButton() {
    let b = document.getElementById('wardiyaBtn');
    if (!b) {
        const anchor = document.getElementById('shiftIndicator');
        if (!anchor) return;
        b = document.createElement('button');
        b.id = 'wardiyaBtn'; b.className = 'btn btn-ghost btn-xs'; b.textContent = 'ورديتي';
        b.onclick = handleWardiya; anchor.after(b);
    }
    b.style.display = currentUser && currentUser.type !== 'owner' ? '' : 'none';
}
function askCash(msg) {
    const v = prompt(msg);
    if (v === null) return null;
    const n = Number(v.trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
    if (v.trim() === '' || !Number.isFinite(n) || n < 0) { showToast('اكتب مبلغ صحيح', 'error'); return null; }
    return n;
}
let wardiyaBusy = false;
async function handleWardiya() {
    if (wardiyaBusy || !requireOnline()) return;
    wardiyaBusy = true;
    try {
        const open = await rpc('my_wardiya');
        if (!open) {
            const cash = askCash('بدء الوردية: الكاش اللي استلمته في العهدة كام؟ (اكتب 0 لو مفيش)');
            if (cash === null) return;
            await rpc('open_wardiya', { p_cash: cash });
            showToast('ورديتك بدأت', 'success');
        } else {
            const cash = askCash('قفل الوردية: عدّ الكاش اللي معاك واكتب المبلغ');
            if (cash === null || !confirm('تأكيد قفل ورديتك بمبلغ ' + money(cash) + '؟')) return;
            const r = await rpc('close_wardiya', { p_counted: cash });
            const d = Number(r.difference);
            alert('المفروض: ' + money(r.expected) + '\nالمعدود: ' + money(cash) + '\n' + (d === 0 ? 'مظبوط' : (d < 0 ? 'عجز: ' : 'زيادة: ') + money(Math.abs(d))));
        }
    } catch (e) {
        showToast(String(e.message || '').includes('no_day') ? 'مفيش شيفت يوم مفتوح' : t('error_general'), 'error');
    } finally { wardiyaBusy = false; }
}

function updateShiftIndicator() {
    ensureWardiyaButton();
    const indicator = document.getElementById('shiftIndicator');
    const label = document.getElementById('shiftStatusLabel');
    const closeShiftBtn = document.getElementById('dashCloseShiftBtn');

    if (currentShift && currentShift.status === 'open') {
        if (indicator) {
            indicator.className = 'shift-indicator';
            label.textContent = t('shift_open');
            label.style.color = 'var(--success)';
            const time = new Date(currentShift.opened_at).toLocaleTimeString();
            indicator.title = `فتح في: ${time}`;
        }
        if (closeShiftBtn) {
            closeShiftBtn.className = 'btn btn-danger btn-block';
            closeShiftBtn.innerHTML = `<i class="fa-solid fa-lock"></i> <span data-i18n="close_shift">${t('close_shift')}</span>`;
            closeShiftBtn.onclick = openCloseShiftSheet;
        }
    } else {
        if (indicator) {
            indicator.className = 'shift-indicator closed';
            label.textContent = t('shift_closed');
            label.style.color = 'var(--danger)';
        }
        if (closeShiftBtn) {
            closeShiftBtn.className = 'btn btn-primary btn-block';
            closeShiftBtn.innerHTML = `<i class="fa-solid fa-unlock"></i> <span data-i18n="open_new_shift">${t('open_new_shift')}</span>`;
            closeShiftBtn.onclick = openNewShift;
        }
    }
}

// ============================================================
// QR CODE
// ============================================================
async function generateQRCodePage() {
    if (!business) {
        showToast('لا يوجد نشاط تجاري', 'error');
        return;
    }
    let slug = '';
    try { slug = await rpc('public_slug'); } catch (e) { /* أوفلاين */ }
    if (!/^[a-z0-9][a-z0-9-]{3,40}$/.test(slug || '')) { showToast(t('error_general'), 'error'); return; }
    const baseUrl = window.location.origin + window.location.pathname;
    const customerUrl = baseUrl + '?customer=true&m=' + encodeURIComponent(slug);
    const qrApiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(customerUrl);
    document.getElementById('qrCodeImagePage').src = qrApiUrl;
    qrGenerated = true;
    localStorage.setItem('platepro_customer_url', customerUrl);
    showToast(t('qr_generated'), 'success');
}

function downloadQRPage() {
    const link = document.createElement('a');
    link.download = 'QR_' + (business ? business.code : 'cafe') + '.png';
    link.href = document.getElementById('qrCodeImagePage').src;
    link.click();
}

// ============================================================
// REALTIME SYNC
// ============================================================
function getTableLabel(tableId) {
    const table = tables.find(t => t.id === tableId);
    return table ? table.number : '?';
}

function startRealtimeSync() { /* استُبدل بـ startAutoRefresh (polling) لأن RLS بتعتمد على header الجلسة */ }

function stopRealtimeSync() { if (refreshInterval) { clearInterval(refreshInterval); refreshInterval = null; } }

// ============================================================
// CUSTOMER PAGE
// ============================================================
function initCustomerPage() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('customer') === 'true') {
        document.getElementById('setupScreen').classList.remove('active');
        document.getElementById('mainApp').classList.remove('active');
        document.getElementById('customerPage').classList.add('active');
        loadCustomerData();
    }
}

async function loadCustomerData() {
    const qp = new URLSearchParams(window.location.search);
    const slug = (qp.get('m') || '').toLowerCase(), bizId = qp.get('biz');
    const bySlug = /^[a-z0-9][a-z0-9-]{3,40}$/.test(slug);
    const nameEl = document.getElementById('customerBizName');
    const box = document.getElementById('customerMenuItems');
    const fail = (m) => { nameEl.textContent = m; box.innerHTML = ''; };
    if (!bySlug && !safeId(bizId)) { fail('رابط غير صحيح'); return; }
    customerBusinessId = bySlug ? null : bizId;
    if (!supabaseClient) { fail('خطأ في الاتصال'); return; }
    try {
        const d = bySlug ? await rpc('customer_menu_s', { p_slug: slug }) : await rpc('customer_menu', { p_biz: bizId });
        if (!d || !d.business) { fail('مطعم غير موجود'); return; }
        customerBusiness = d.business;
        if (bySlug) customerBusinessId = d.business.id;
        brandPullRemote(bySlug ? slug : bizId);
        nameEl.textContent = d.business.name;
        document.title = d.business.name + ' - Menu';
        customerMenuItems = d.items || [];
        customerCategories = d.categories || [];
        customerTypes = d.order_types || {}; customerZones = d.zones || [];
        loadFeesSettings();
        renderCustomerTables(d.tables || []);
        await refreshCustomerOrder();
        renderCustomerTypes();
        renderCustomerCategories();
        renderCustomerItems();
        updateCustomerCartUI();
    } catch (e) { fail('خطأ في التحميل'); }
}

function renderCustomerTables(list) {
    const sel = document.getElementById('customerTableSelect');
    sel.innerHTML = '';
    const first = document.createElement('option');
    first.value = '';
    first.textContent = list.length ? '-- اختر طاولة --' : 'مفيش طاولات متاحة حالياً';
    sel.appendChild(first);
    list.forEach(r => {
        const o = document.createElement('option');
        o.value = safeId(r.id);
        o.textContent = 'طاولة ' + Number(r.number) + ' (' + (Number(r.capacity) || 4) + ' أشخاص)';
        sel.appendChild(o);
    });
}

function renderCustomerCategories() {
    const container = document.getElementById('customerCategories');
    if (!container) return;
    container.innerHTML = `<button class="btn active" onclick="filterCustomerItems('all')">${t('all')}</button>
                ${customerCategories.map(cat => `<button class="btn" onclick="filterCustomerItems('${safeId(cat.id)}')"><i class="fa-solid ${safeIcon(cat.icon)}"></i> ${escapeHtml(cat.name)}</button>`).join('')}`;
}

function filterCustomerItems(categoryId) {
    currentCustomerFilter = categoryId;
    document.querySelectorAll('#customerCategories .btn').forEach(btn => btn.classList.remove('active'));
    const btns = document.querySelectorAll('#customerCategories .btn');
    const idx = categoryId === 'all' ? 0 : customerCategories.findIndex(c => c.id === categoryId) + 1;
    if (btns[idx]) btns[idx].classList.add('active');
    renderCustomerItems(categoryId);
}

function renderCustomerItems(categoryId) {
    const container = document.getElementById('customerMenuItems');
    if (!container) return;
    let items = customerMenuItems;
    if (categoryId && categoryId !== 'all') {
        items = items.filter(item => item.category_id === categoryId);
    }
    if (!items || items.length === 0) {
        container.innerHTML = `<div class="empty" style="padding:40px 16px;"><i class="fa-solid fa-utensils" style="font-size:40px;"></i><div style="font-size:16px; font-weight:700; margin-top:8px;">${t('no_items')}</div><div style="font-size:13px; color:var(--text-muted);">جاري تحديث المنيو</div></div>`;
        return;
    }
    container.innerHTML = items.map(item => {
        let imageHtml = '<i class="fa-solid fa-utensils"></i>';
        if (item.image_url) {
            imageHtml = `<img src="${safeImg(item.image_url)}" alt="${escapeHtml(item.name)}" onerror="this.style.display='none';this.parentElement.classList.add('img-missing')">`;
        }
        return `<div class="customer-menu-card">
                        <div class="item-image">${imageHtml}</div>
                        <div class="item-info">
                            <div class="item-name">${escapeHtml(item.name)}</div>
                            ${item.description ? `<div class="item-desc">${escapeHtml(item.description)}</div>` : ''}
                            <div class="item-price">${money(item.price)} ج.م</div>
                        </div>
                        <div class="item-actions">
                            ${item.is_available === false ? NA_BADGE : `<button class="btn btn-primary btn-xs" onclick="addToCustomerCart('${safeId(item.id)}')"><i class="fa-solid fa-plus"></i></button>`}
                        </div>
                    </div>`;
    }).join('');
}

// ============================================================
// CUSTOMER CART
// ============================================================
function addToCustomerCart(itemId) {
    const item = customerMenuItems.find(i => i.id === itemId);
    if (!item || item.is_available === false) return;
    const existing = customerCart.find(i => i.id === itemId);
    if (existing) { existing.quantity += 1; } else { customerCart.push({ ...item, quantity: 1, note: '' }); }
    updateCustomerCartUI();
    showCustomerToast('تم إضافة ' + item.name);
}

// حد أقصى لطول الملاحظة لمنع أي محاولة إدخال بيانات ضخمة أو ضارة
const MAX_NOTE_LENGTH = 200;

function sanitizeNote(raw) {
    if (!raw) return '';
    return String(raw).trim().slice(0, MAX_NOTE_LENGTH);
}

function updateCustomerCartNote(index, value) {
    const item = customerCart[index];
    if (!item) return;
    item.note = sanitizeNote(value);
}

function updateCustomerCartUI() {
    const cart = document.getElementById('customerCart');
    const count = customerCart.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = customerCart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const __r = customerRates(), __fee = customerDeliveryFee();
    const serviceFee = subtotal * (__r.svc / 100);
    const vat = (subtotal + serviceFee) * (__r.vat / 100);
    const total = subtotal + serviceFee + vat + __fee;

    document.getElementById('cartCount').textContent = count;
    document.getElementById('cartTotal').textContent = money(total);
    if (cart) cart.style.display = count > 0 ? 'block' : 'none';
}

function showCustomerCart() {
    const container = document.getElementById('customerCartItems');
    if (customerCart.length === 0) {
        container.innerHTML = `<div class="empty">${t('empty_cart')}</div>`;
        document.getElementById('customerCartTotal').textContent = '0';
        openSheet('customerCartOverlay');
        return;
    }
    container.innerHTML = customerCart.map((item, index) =>
        `<div class="order-item">
                        <div style="flex:1;">
                            <div class="item-name">${escapeHtml(item.name)}</div>
                            <div class="item-details">${item.quantity} × ${money(item.price)}
                                <button class="btn btn-xs" style="background:var(--danger);color:#fff;border:none;border-radius:4px;cursor:pointer;margin-right:8px;" onclick="removeFromCustomerCart(${index})"><i class="fa-solid fa-minus"></i></button>
                            </div>
                            <input type="text" class="item-note-input" maxlength="${MAX_NOTE_LENGTH}" placeholder="${t('item_note_placeholder')}" value="${escapeHtml(item.note || '')}" oninput="updateCustomerCartNote(${index}, this.value)">
                        </div>
                        <div class="item-price">${money(item.price * item.quantity)}</div>
                    </div>`
    ).join('');

    const subtotal = customerCart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const __r = customerRates(), __fee = customerDeliveryFee();
    const serviceFee = subtotal * (__r.svc / 100);
    const vat = (subtotal + serviceFee) * (__r.vat / 100);
    const total = subtotal + serviceFee + vat + __fee;

    document.getElementById('cartSubtotal').textContent = money(subtotal);
    document.getElementById('serviceFeePercent').textContent = __r.svc;
    document.getElementById('cartServiceFee').textContent = money(serviceFee);
    document.getElementById('vatPercent').textContent = __r.vat;
    const __fr = document.getElementById('deliveryFeeRow'); if (__fr) { __fr.style.display = customerOrderType === 'delivery' ? 'flex' : 'none'; document.getElementById('cartDeliveryFee').textContent = money(__fee); }
    document.getElementById('cartVat').textContent = money(vat);
    document.getElementById('customerCartTotal').textContent = money(total);

    openSheet('customerCartOverlay');
}

function removeFromCustomerCart(index) {
    customerCart.splice(index, 1);
    updateCustomerCartUI();
    showCustomerCart();
}

function showCustomerToast(msg) {
    const el = document.getElementById('customerToast');
    el.textContent = msg;
    el.className = 'toast success';
    el.style.display = 'block';
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.display = 'none'; }, 2000);
}

// ============================================================
// SUBMIT CUSTOMER ORDER
// ============================================================
async function submitCustomerOrder() {
    const errEl = document.getElementById('customerCartError');
    errEl.textContent = '';
    const tableId = document.getElementById('customerTableSelect').value;
    if (customerCart.length === 0) { errEl.textContent = t('error_no_items'); return; }
    const extType = (!customerOpenOrder && customerOrderType !== 'dine_in') ? customerOrderType : null;
    if (!extType && !tableId) { errEl.textContent = 'اختر رقم الطاولة أولاً'; return; }
    if (!customerBusiness) { errEl.textContent = t('error_general'); return; }
    const cv = id => ((document.getElementById(id) || {}).value || '').trim();
    const cust = extType ? { name: cv('custName'), phone: cv('custPhone'), address: cv('custAddress'), zone: cv('custZone') } : null;
    if (extType && (!cust.name || cust.phone.replace(/\D/g, '').length < 7 || (extType === 'delivery' && (!cust.address || !cust.zone)))) { errEl.textContent = t(extType === 'delivery' ? 'ot_cust_err_del' : 'ot_cust_err'); return; }
    try {
        // السيرفر بيحسب الأسعار والإجمالي؛ بنبعت بس id + كمية + ملاحظة
        const itemsArg = customerCart.map(i => ({ id: i.id, quantity: i.quantity, note: sanitizeNote(i.note) }));
        const wasAdd = !!customerOpenOrder;
        if (wasAdd) {
            await rpc('customer_add_items', { p_biz: customerBusiness.id, p_order: customerOpenOrder.id, p_items: itemsArg });
        } else {
            const newId = extType
                ? await rpc('customer_order_x', { p_biz: customerBusiness.id, p_type: extType, p_items: itemsArg, p_cust: cust })
                : await rpc('customer_order', { p_biz: customerBusiness.id, p_table: tableId, p_items: itemsArg });
            if (newId) saveCustomerOrder(newId, extType ? null : tableId);
        }
        customerCart = [];
        updateCustomerCartUI();
        closeSheet('customerCartOverlay');
        showCustomerToast(wasAdd ? 'تمت إضافة الأصناف لطلبك' : t('order_created'));
        await loadCustomerData();
    } catch (e) {
        const m = String(e.message || ''); errEl.textContent = m.includes('item_unavailable') ? 'في صنف في طلبك بقى غير متوفر، امسحه وحاول تاني' : m.includes('table_busy') ? 'الطاولة أصبحت مشغولة، اختر طاولة أخرى' : (m.includes('feature_disabled') ? PLAN_MSG.customer : (m.includes('order_closed') ? (clearCustomerOrder(), 'طلبك السابق اتقفل، اعمل طلب جديد') : t('error_general')));
        loadCustomerData();
    }
}

// ============================================================
// SETUP / ACTIVATION / LOCK
// ============================================================
async function handleSetupContinue() {
    const code = document.getElementById('setupBusinessCode').value.trim().toUpperCase().slice(0, 32);
    const errEl = document.getElementById('setupError');
    errEl.textContent = '';
    if (!/^[A-Z0-9_-]{2,32}$/.test(code)) { errEl.textContent = t('error_invalid_code'); return; }
    const btn = document.getElementById('setupContinueBtn');
    btn.disabled = true;
    try {
        const r = await rpc('device_status', { p_code: code, p_device: getDeviceId() });
        if (!r || !r.business) { errEl.textContent = t('error_invalid_code'); return; }
        business = r.business;
        localStorage.setItem('platepro_business_code', code);
        loadLogo(); loadFeesSettings(); brandPullRemote(business.code);
        if (!r.device) {
            document.getElementById('activationBizName').textContent = business.name;
            showScreen('activationScreen');
            return;
        }
        deviceRecord = r.device;
        proceedToLock();
    } catch (e) {
        errEl.textContent = t('error_connection');
    } finally { btn.disabled = false; }
}

async function handleActivateDevice() {
    const code = document.getElementById('activationCodeInput').value.trim().toUpperCase().slice(0, 32);
    const errEl = document.getElementById('activationError');
    errEl.textContent = '';
    if (!code) { errEl.textContent = t('error_general'); return; }
    try {
        const r = await rpc('activate_device', { p_code: business.code, p_device: getDeviceId(), p_activation: code });
        if (!r || r.error) { errEl.textContent = r && r.error === 'locked' ? 'محاولات كتير، حاول بعد 15 دقيقة' : 'الكود غير صحيح أو مستخدم قبل كده.'; return; }
        deviceRecord = r;
        showToast(t('device_activated'), 'success');
        proceedToLock();
    } catch (e) { console.warn('rpc failed:', e && e.code, e && e.message); errEl.textContent = String(e && e.message || '').includes('device_limit') ? PLAN_MSG.devices : t('error_connection'); }
}

function proceedToLock() {
    document.getElementById('lockBizCode').textContent = business.code;
    document.getElementById('lockBizName').textContent = business.name;

    const expiry = deviceRecord.expiry_date ? new Date(deviceRecord.expiry_date) : null;
    const subLine = document.getElementById('subStatusLine');
    if (deviceRecord.revoked || !deviceRecord.is_active) {
        subLine.textContent = 'الجهاز موقوف — تواصل مع الإدارة';
    } else if (expiry && expiry < new Date()) {
        subLine.textContent = 'الاشتراك منتهي — تواصل مع الإدارة';
    } else if (expiry) {
        const days = Math.ceil((expiry - new Date()) / 86400000);
        subLine.textContent = `متبقي ${days} يوم على الاشتراك`;
    }
    resetLockRole();
    showScreen('lockScreen');
}

function selectLockRole(role) {
    document.getElementById('lockError').textContent = '';
    document.getElementById('lockRoleChoice').style.display = 'none';
    document.getElementById('lockOwnerForm').style.display = role === 'owner' ? 'block' : 'none';
    document.getElementById('lockEmployeeForm').style.display = role === 'employee' ? 'block' : 'none';
}

function resetLockRole() {
    document.getElementById('lockError').textContent = '';
    document.getElementById('lockPinInput').value = '';
    document.getElementById('lockEmpName').value = '';
    document.getElementById('lockEmpPin').value = '';
    document.getElementById('lockOwnerForm').style.display = 'none';
    document.getElementById('lockEmployeeForm').style.display = 'none';
    document.getElementById('lockRoleChoice').style.display = 'block';
}

function handleEmployeeUnlock() {
    return doLogin(document.getElementById('lockEmpPin').value.trim(), document.getElementById('lockEmpName').value.trim().slice(0, 60));
}

async function doLogin(pin, name) {
    const errEl = document.getElementById('lockError');
    errEl.textContent = '';
    if (!/^\d{4,12}$/.test(pin) || (name !== null && !name)) { errEl.textContent = t('error_general'); return; }
    const key = name === null ? 'owner' : name.trim().toLowerCase();
    const enter = async (user, offline) => {
        currentUser = { type: user.is_owner ? 'owner' : 'employee', ...user, offline };
        OfflineSync.setContext({ bizId: business.id, user: currentUser, fees: { service: serviceFeePercent, vat: vatPercent } });
        document.getElementById('lockPinInput').value = '';
        document.getElementById('lockEmpPin').value = '';
        await loadPlan(offline);
        await enterMainApp();
        registerPush(); showPushPrompt(); applyPendingNav(); renderPlanBanner();
    };
    try {
        const r = await rpc('app_login', { p_code: business.code, p_device: getDeviceId(), p_pin: pin, p_name: name });
        if (!r || !r.token) {
            errEl.textContent = r && r.error === 'locked' ? 'محاولات كتير، حاول بعد 15 دقيقة' : (r && r.error === 'device' ? 'الجهاز غير مفعّل أو منتهي — تواصل مع الإدارة' : t('error_invalid_pin'));
            return;
        }
        supabaseClient = window.makeClient(r.token);
        window.supabaseClient = supabaseClient;
        window._pendingLogin = null;
        OfflineSync.saveCreds(business.id, key, pin, r.user).catch(() => {});
        enter(r.user, false);
    } catch (e) {
        if (e && (e.code === 'OFFLINE' || !navigator.onLine || /fetch|network/i.test(String(e.message)))) {
            const o = await OfflineSync.offlineLogin(business.id, key, pin);
            if (o.ok) { window._pendingLogin = { pin, name }; enter(o.user, true); return; }
            errEl.textContent = o.error === 'locked' ? 'محاولات كتير، حاول بعد 15 دقيقة'
                : o.error === 'no_cred' ? 'مفيش اتصال — لازم تسجّل دخول مرة على الأقل والإنترنت شغّال على الجهاز ده (وخلال آخر 3 أيام).'
                : t('error_invalid_pin');
            return;
        }
        console.warn('login failed:', e && e.code, e && e.message);
        errEl.textContent = t('error_connection');
    }
}
function handleUnlock() { return doLogin(document.getElementById('lockPinInput').value.trim(), null); }

function lockApp() {
    currentUser = null;
    window._pendingLogin = null;
    stopRealtimeSync();
    supabaseClient = window.makeClient(null);
    window.supabaseClient = supabaseClient;
    orders = {}; employees = []; menuItems = [];
    reservations = []; rsvSettings = null; rsvSeen = null; closeRsvPopup();
    document.getElementById('lockPinInput').value = '';
    document.getElementById('lockEmpPin').value = '';
    proceedToLock();
}

// ============================================================
// MAIN APP
// ============================================================
async function enterMainApp() {
    document.getElementById('headerBizName').textContent = business.name;
    document.getElementById('headerBizCode').textContent = business.code;
    showScreen('mainApp');

    loadTheme();
    loadFeesSettings();
    loadLogo();
    await loadAllData();

    await loadOrOpenShift();

    startRealtimeSync();

    document.getElementById('dashBizName').textContent = business.name;
    updateLogoUI();

    if (currentUser.type === 'owner') {
        currentUser.permissions = {
            dashboard: true, tables: true, orders: true, menu: true, settings: true,
            create_orders: true, add_expense: true, delete_expense: false, close_shift: true, print_receipt: true,
            manage_menu: true, view_revenue: true, view_expenses: true
        };
    }

    updateUIByPermissions();
    brandSyncAfterLogin();
    loadReservations(true).then(() => { updateRsvBadge(); renderTables(); });
    applyTranslations();
    renderDashboard();
    renderTables();
    renderKitchenOrders();
    renderMenuView();
    renderMenuManagement();
    renderSettings();
    updateShiftIndicator();

    setInterval(async () => {
        if (!currentUser) return;
        if (!shiftManuallyClosed && (!currentShift || currentShift.status !== 'open')) {
            await loadOrOpenShift();
        }
        updateShiftIndicator();
    }, 10000);

    startAutoRefresh();
}

// ============================================================
// SHIFT MANAGEMENT
// ============================================================
async function loadOrOpenShift() {
    if (!supabaseClient || !business) {
        console.warn('Cannot load shift: missing client or business');
        return null;
    }

    try {
        let { data: shift, error } = await supabaseClient
            .from('shifts')
            .select('*')
            .eq('business_id', business.id)
            .eq('status', 'open')
            .maybeSingle();

        if (error) {
            console.error('Error fetching shift:', error);
        }

        if (!shift) {
            console.log('No open shift found, creating new one...');
            try {
                const { data: newShift, error: createError } = await supabaseClient
                    .from('shifts')
                    .insert({
                        business_id: business.id,
                        opened_at: new Date().toISOString(),
                        status: 'open',
                        total_revenue: 0,
                        total_expenses: 0,
                        total_profit: 0,
                        opened_by: currentUser?.name || 'نظام'
                    })
                    .select()
                    .single();

                if (!createError && newShift) {
                    shift = newShift;
                    console.log(`New shift opened for business: ${business.name}`);
                    showToast('تم فتح شيفت جديد', 'success');
                } else {
                    console.error('Error creating shift:', createError);
                }
            } catch (e) {
                console.error('Error in shift creation:', e);
            }
        } else {
            console.log(`Shift already open since: ${new Date(shift.opened_at).toLocaleString()}`);
        }

        if (shift) {
            currentShift = shift;
            shiftManuallyClosed = false;
            updateShiftIndicator();
            return shift;
        } else {
            currentShift = {
                id: 'temp_' + Date.now(),
                business_id: business.id,
                status: 'open',
                opened_at: new Date().toISOString(),
                opened_by: currentUser?.name || 'نظام',
                total_revenue: 0,
                total_expenses: 0,
                total_profit: 0
            };
            console.log('Using temporary shift in memory');
            updateShiftIndicator();
            return currentShift;
        }

    } catch (e) {
        console.error('Error in loadOrOpenShift:', e);
        currentShift = {
            id: 'temp_' + Date.now(),
            business_id: business.id,
            status: 'open',
            opened_at: new Date().toISOString(),
            opened_by: currentUser?.name || 'نظام',
            total_revenue: 0,
            total_expenses: 0,
            total_profit: 0
        };
        updateShiftIndicator();
        return currentShift;
    }
}

async function closeShift() {
    if (!requireOnline()) return;
    if (!supabaseClient || !currentShift) {
        showToast('لا يوجد شيفت مفتوح', 'warning');
        return null;
    }

    if (!hasPermission('close_shift') && currentUser?.type !== 'owner') {
        showToast(t('error_permission'), 'error');
        return null;
    }

    if (currentShift.id && currentShift.id.toString().startsWith('temp_')) {
        showToast('هذا شيفت مؤقت، سيتم إنشاء شيفت جديد تلقائياً', 'warning');
        currentShift = null;
        shiftManuallyClosed = true;
        updateShiftIndicator();
        return { revenue: 0, totalExpenses: 0, profit: 0 };
    }

    try {
        const { data: openStaff } = await supabaseClient.from('staff_shifts').select('employee_name').eq('shift_id', currentShift.id).is('closed_at', null);
        if (openStaff && openStaff.length) {
            const names = openStaff.map(w => w.employee_name).join('، ');
            if (!confirm('ورديات لسه مفتوحة: ' + names + '\n\nخد بالك إن الورديات المفتوحة بتتقفل من غير جرد، فممكن موظف يقفل اليوم قبل ما زميله (أو هو نفسه) يعدّ الكاش، والعجز ميظهرش.\n\nتقفل اليوم برضه؟')) return null;
        }

        const { data: completedOrders, error: ordersError } = await supabaseClient
            .from('orders')
            .select('total')
            .eq('business_id', business.id)
            .eq('status', 'paid')
            .gte('created_at', currentShift.opened_at);

        if (ordersError) throw ordersError;

        const revenue = (completedOrders || []).reduce((sum, o) => sum + (Number(o.total) || 0), 0);

        const { data: expenses, error: expensesError } = await supabaseClient
            .from('expenses')
            .select('amount')
            .eq('shift_id', currentShift.id);

        if (expensesError) throw expensesError;

        const totalExpenses = (expenses || []).reduce((sum, e) => sum + Number(e.amount), 0);

        const profit = revenue - totalExpenses;

        const { error: updateError } = await supabaseClient
            .from('shifts')
            .update({
                status: 'closed',
                closed_at: new Date().toISOString(),
                closed_by: currentUser?.name || 'نظام',
                total_revenue: revenue,
                total_expenses: totalExpenses,
                total_profit: profit
            })
            .eq('id', currentShift.id);

        if (updateError) throw updateError;

        showToast(`تم إقفال الشيفت - الإيراد: ${money(revenue)}`, 'success');
        currentShift = null;
        shiftManuallyClosed = true;
        updateShiftIndicator();
        renderDashboard();
        renderSettings();

        return { revenue, totalExpenses, profit };

    } catch (e) {
        console.error('Error closing shift:', e);
        showToast(t('shift_close_failed'), 'error');
        throw e;
    }
}

async function openCloseShiftSheet() {
    if (!hasPermission('close_shift') && currentUser?.type !== 'owner') {
        showToast(t('error_permission'), 'error');
        return;
    }

    if (!currentShift) {
        await loadOrOpenShift();
        if (!currentShift) {
            showToast(t('no_open_shift'), 'warning');
            return;
        }
    }

    if (!supabaseClient) return;

    try {
        const { data: completedOrders } = await supabaseClient
            .from('orders')
            .select('total')
            .eq('business_id', business.id)
            .eq('status', 'paid')
            .gte('created_at', currentShift.opened_at);

        const revenue = (completedOrders || []).reduce((sum, o) => sum + (Number(o.total) || 0), 0);

        const { data: expenses } = await supabaseClient
            .from('expenses')
            .select('amount')
            .eq('shift_id', currentShift.id);

        const totalExpenses = (expenses || []).reduce((sum, e) => sum + Number(e.amount), 0);

        const profit = revenue - totalExpenses;

        document.getElementById('closeShiftSummary').innerHTML = `
            <div class="list-row">
                <div class="row-title">تاريخ الفتح</div>
                <div class="row-value mono">${new Date(currentShift.opened_at).toLocaleString()}</div>
            </div>
            <div class="list-row">
                <div class="row-title">فتح بواسطة</div>
                <div class="row-value mono">${escapeHtml(currentShift.opened_by || 'نظام')}</div>
            </div>
            <div class="list-row">
                <div class="row-title">الطلبات المدفوعة</div>
                <div class="row-value mono">${completedOrders?.length || 0}</div>
            </div>
            <div class="list-row">
                <div class="row-title">${t('shift_revenue')}</div>
                <div class="row-value mono" style="color:var(--success);">${money(revenue)}</div>
            </div>
            <div class="list-row">
                <div class="row-title">${t('shift_expenses')}</div>
                <div class="row-value mono" style="color:var(--danger);">${money(totalExpenses)}</div>
            </div>
            <div class="list-row" style="border-bottom: 2px solid var(--primary); padding-bottom: 12px;">
                <div class="row-title" style="font-size:16px; font-weight:800;">${t('shift_profit')}</div>
                <div class="row-value mono" style="font-size:18px; color:var(--primary-dark);">${money(profit)}</div>
            </div>
            <div style="font-size:11px; color:var(--text-muted); margin-top:8px; text-align:center;">
                تأكد من تحصيل جميع المدفوعات قبل الإقفال
            </div>
        `;

        try { const bd = await rpc('shift_breakdown', { p_shift: currentShift.id }); document.getElementById('closeShiftSummary').insertAdjacentHTML('beforeend', breakdownHtml(bd)); } catch (e) { /* الدالة لسه متركّبة؟ */ }

        document.getElementById('confirmCloseShiftBtn').onclick = async function() {
            const btn = this;
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الإقفال...';
            
            try {
                await closeShift();
                closeSheet('closeShiftOverlay');
                renderDashboard();
                renderSettings();
                updateShiftIndicator();
            } catch (e) {
                showToast(t('shift_close_failed'), 'error');
            } finally {
                btn.disabled = false;
                btn.innerHTML = '<span data-i18n="confirm_close">تأكيد الإقفال</span>';
            }
        };

        openSheet('closeShiftOverlay');
    } catch (e) {
        console.error('Error in openCloseShiftSheet:', e);
        showToast(t('error_general'), 'error');
    }
}

// ============================================================
// SHIFT HISTORY - سجل الشيفتات (صفحة منفصلة)
// ============================================================
async function renderShiftHistoryPage(filter = 'daily') {
    if (!hasPermission('view_revenue')) { document.getElementById('shiftHistoryListPage').innerHTML = `<div class="empty">${t('error_permission')}</div>`; return; }
    const container = document.getElementById('shiftHistoryListPage');
    if (!container) return;
    
    if (!supabaseClient || !business) {
        container.innerHTML = `<div class="empty">${t('loading')}</div>`;
        return;
    }
    
    try {
        let startDate;
        const now = new Date();
        
        if (filter === 'daily') {
            startDate = new Date(now);
            startDate.setHours(0, 0, 0, 0);
        } else if (filter === 'weekly') {
            startDate = new Date(now);
            startDate.setDate(now.getDate() - 7);
        } else if (filter === 'monthly') {
            startDate = new Date(now);
            startDate.setMonth(now.getMonth() - 1);
        }
        
        const { data: shifts, error } = await supabaseClient
            .from('shifts')
            .select('*')
            .eq('business_id', business.id)
            .eq('status', 'closed')
            .gte('closed_at', startDate.toISOString())
            .order('closed_at', { ascending: false });
        
        if (error) throw error;
        
        if (!shifts || shifts.length === 0) {
            container.innerHTML = `<div class="empty"><i class="fa-solid fa-clock"></i> لا توجد شيفتات ${filter === 'daily' ? 'اليوم' : filter === 'weekly' ? 'هذا الأسبوع' : 'هذا الشهر'}</div>`;
            return;
        }
        
        container.innerHTML = shifts.map(shift => `
            <div class="shift-card" onclick="viewShiftDetail('${safeId(shift.id)}')">
                <div class="shift-card-header">
                    <div class="shift-card-date">${new Date(shift.closed_at).toLocaleDateString('ar-EG')}</div>
                    <span class="badge badge-gold">${new Date(shift.closed_at).toLocaleTimeString('ar-EG')}</span>
                </div>
                <div class="shift-card-stats">
                    <span>${t('shift_revenue')}: <span class="revenue">${money(shift.total_revenue || 0)}</span></span>
                    ${hasPermission('view_expenses') ? `<span>${t('shift_expenses')}: ${money(shift.total_expenses || 0)}</span>
                    <span>${t('shift_profit')}: ${money(shift.total_profit || 0)}</span>` : ''}
                    <span>${escapeHtml(shift.closed_by || 'نظام')}</span>
                </div>
            </div>
        `).join('');
        
    } catch (e) {
        console.error('Error loading shift history:', e);
        container.innerHTML = `<div class="empty">حدث خطأ في تحميل السجل</div>`;
    }
}

function filterShiftHistory(filter) {
    shiftFilter = filter;
    document.querySelectorAll('#shiftFilterTabs .btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    renderShiftHistoryPage(filter);
}

// ============================================================
// SHIFT DETAIL - تفاصيل الشيفت
// ============================================================
async function viewShiftDetail(shiftId) {
    if (!hasPermission('view_revenue')) { showToast(t('error_permission'), 'error'); return; }
    if (!supabaseClient || !business) return;
    
    try {
        // جلب بيانات الشيفت
        const { data: shift, error: shiftError } = await supabaseClient
            .from('shifts')
            .select('*')
            .eq('id', shiftId)
            .single();
        
        if (shiftError) throw shiftError;
        
        // جلب الطلبات في هذا الشيفت
        const { data: ordersData, error: ordersError } = await supabaseClient
            .from('orders')
            .select('*, order_items(*, menu_items(*))')
            .eq('business_id', business.id)
            .gte('created_at', shift.opened_at)
            .lte('created_at', shift.closed_at || new Date().toISOString())
            .order('created_at', { ascending: true });
        
        if (ordersError) throw ordersError;
        
        // عرض تفاصيل الشيفت
        document.getElementById('shiftDetailDate').textContent = new Date(shift.closed_at).toLocaleDateString('ar-EG');
        document.getElementById('shiftDetailMeta').textContent = 
            `${new Date(shift.opened_at).toLocaleTimeString('ar-EG')} - ${new Date(shift.closed_at).toLocaleTimeString('ar-EG')} · ${escapeHtml(shift.closed_by || 'نظام')}`;
        
        document.getElementById('detailRevenue').textContent = money(shift.total_revenue || 0);
        document.getElementById('detailOrders').textContent = ordersData?.length || 0;
        
        // حساب عدد الطاولات المستخدمة
        const uniqueTables = new Set(ordersData?.map(o => o.table_id).filter(Boolean) || []);
        document.getElementById('detailTables').textContent = uniqueTables.size || 0;
        
        // المصروفات وصافي الربح
        let moneyBox = document.getElementById('shiftDetailMoney');
        if (!moneyBox) {
            moneyBox = document.createElement('div'); moneyBox.id = 'shiftDetailMoney';
            document.getElementById('shiftDetailOrders').before(moneyBox);
        }
        moneyBox.innerHTML = '';
        if (hasPermission('view_expenses') && safeId(shift.id)) {
            const { data: exps, error: expErr } = await supabaseClient.from('expenses').select('description, amount').eq('shift_id', shift.id);
            const row = (title, val, color) => `<div class="list-row"><div class="row-title">${title}</div><div class="row-value mono" style="color:${color};">${money(val)}</div></div>`;
            moneyBox.innerHTML = `<div class="card">
                ${row(t('shift_expenses'), Number(shift.total_expenses) || 0, 'var(--danger)')}
                ${row(t('shift_profit'), Number(shift.total_profit) || 0, Number(shift.total_profit) < 0 ? 'var(--danger)' : 'var(--success)')}
                ${expErr ? '' : (exps || []).map(e => row('• ' + escapeHtml(e.description || '-'), Number(e.amount) || 0, 'inherit')).join('')}
            </div>`;
        }

        const { data: wards } = await supabaseClient.from('staff_shifts').select('*').eq('shift_id', shift.id).order('opened_at');
        (wards || []).forEach(w => {
            const d = Number(w.difference);
            const res = w.counted_cash === null ? 'من غير جرد' : d === 0 ? 'مظبوط' : (d < 0 ? 'عجز ' : 'زيادة ') + money(Math.abs(d));
            moneyBox.insertAdjacentHTML('beforeend', `<div class="list-row"><div class="row-title">وردية ${escapeHtml(w.employee_name)}</div><div class="row-value">${res}</div></div>`);
        });

        try { const bd = await rpc('shift_breakdown', { p_shift: shift.id }); moneyBox.insertAdjacentHTML('beforeend', breakdownHtml(bd)); } catch (e) { /* الدالة لسه متركّبة؟ */ }

        // عرض الطلبات
        const ordersContainer = document.getElementById('shiftDetailOrders');
        
        if (!ordersData || ordersData.length === 0) {
            ordersContainer.innerHTML = `<div class="empty">لا توجد طلبات في هذا الشيفت</div>`;
        } else {
            // تجميع الطلبات حسب الطاولة
            const tableOrders = {};
            ordersData.forEach(order => {
                const gk = order.table_id || ('x_' + orderTypeOf(order));
                if (!tableOrders[gk]) {
                    tableOrders[gk] = [];
                }
                tableOrders[gk].push(order);
            });
            
            // جلب بيانات الطاولات
            const tableIds = Object.keys(tableOrders).filter(k => !k.startsWith('x_'));
            const { data: tablesData } = await supabaseClient
                .from('tables')
                .select('*')
                .in('id', tableIds);
            
            const tableMap = {};
            (tablesData || []).forEach(t => { tableMap[t.id] = t; });
            
            // عرض الطاولات مع طلباتها
            ordersContainer.innerHTML = Object.entries(tableOrders).map(([tableId, orders]) => {
                const table = tableMap[tableId];
                const tableNumber = Number(table?.number) || '?';
                const extType = tableId.startsWith('x_') ? tableId.slice(2) : null;
                const totalForTable = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
                
                // تجميع الطلبات حسب الوقت (كل ساعة)
                const timeGroups = {};
                orders.forEach(order => {
                    const hour = new Date(order.created_at).getHours();
                    const timeKey = `${hour}:00 - ${hour + 1}:00`;
                    if (!timeGroups[timeKey]) {
                        timeGroups[timeKey] = [];
                    }
                    timeGroups[timeKey].push(order);
                });
                
                let timeHtml = '';
                Object.entries(timeGroups).forEach(([timeKey, timeOrders]) => {
                    const items = timeOrders.map(o => {
                        const orderItems = o.order_items || [];
                        return orderItems.map(item => 
                            `${item.quantity}× ${escapeHtml(item.menu_items?.name || 'صنف')}`
                        ).join('، ');
                    }).join(' | ');
                    
                    timeHtml += `
                        <div style="background:var(--bg-input); border-radius:var(--radius-sm); padding:8px 12px; margin-bottom:6px;">
                            <div style="display:flex; justify-content:space-between; font-size:13px;">
                                <span style="font-weight:700;">${timeKey}</span>
                                <span style="color:var(--text-muted);">${timeOrders.length} طلبات</span>
                            </div>
                            <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">
                                ${items || 'لا توجد تفاصيل'}
                            </div>
                        </div>
                    `;
                });
                
                return `
                    <div class="table-order-item">
                        <div class="order-header">
                            <div>
                                <div class="order-table">${extType ? escapeHtml(otName(extType)) : 'طاولة ' + tableNumber}</div>
                                <div class="order-time">${orders.length} طلبات · ${money(totalForTable)}</div>
                            </div>
                            <div class="order-total">${money(totalForTable)}</div>
                        </div>
                        <div style="margin-top:8px;">
                            ${timeHtml}
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        navigateTo('view-shift-detail');
        
    } catch (e) {
        console.error('Error loading shift detail:', e);
        showToast('حدث خطأ في تحميل التفاصيل', 'error');
    }
}

// ============================================================
// AUTO REFRESH
// ============================================================
let refreshInterval = null;

function startAutoRefresh() {
    if (refreshInterval) clearInterval(refreshInterval);
    let busy = false;
    refreshInterval = setInterval(async () => {
        if (!currentUser || document.hidden || busy) return;
        busy = true;
        OfflineSync.flush();
        try {
            // الطلبات + تنبيهات (طلب جديد / طلب جاهز)
            const prev = Object.fromEntries(Object.values(orders).map(o => [o.id, o.status]));
            await loadActiveOrders();
            Object.values(orders).forEach(o => {
                if (!(o.id in prev) && o.status === 'pending') ringOnce('new_order', o);
                else if (prev[o.id] && prev[o.id] !== 'ready' && o.status === 'ready') ringOnce('order_ready', o);
                else if (prev[o.id] && prev[o.id] !== 'pending' && o.status === 'pending') ringOnce('new_order', { ...o, addition: true });
            });
            await loadTables();
            await loadReservations(false);

            // نحدّث الشاشة المفتوحة بس
            const view = document.querySelector('.view.active')?.id;
            if (view === 'view-dashboard') await renderDashboard();          // فيها الإيراد والمصروفات
            else if (view === 'view-tables') await renderTables();
            else if (view === 'view-kitchen') renderKitchenOrders();
            else if (view === 'view-menu') {
                // المنيو: ما نعيدش الرسم لو فيه نافذة مفتوحة أو حد بيكتب، ولا لو مفيش تغيير
                const editing = !!document.querySelector('.overlay.show') || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
                if (!editing) {
                    const before = JSON.stringify([menuItems, menuCategories]);
                    await Promise.all([loadMenuItems(), loadMenuCategories()]);
                    if (JSON.stringify([menuItems, menuCategories]) !== before) { renderMenuView(); renderMenuManagement(); }
                }
            }
        } catch (e) { console.warn('refresh failed'); }
        finally { busy = false; }
    }, 3000);
}

// ============================================================
// LOAD ALL DATA
// ============================================================
async function loadAllData() {
    loadDeliveryRefs();
    await loadTables();
    await loadActiveOrders();
    await Promise.all([
        loadMenuItems(),
        loadMenuCategories(),
        loadEmployees(),
        loadPaymentMethods()
    ]);
}

// ============================================================
// DATA LOADERS
// ============================================================
async function loadTables() {
    if (!supabaseClient || !business) return;
    let { data } = await supabaseClient.from('tables').select('*').eq('business_id', business.id).order('number');
    if (!data || data.length === 0) {
        const seed = Array.from({ length: 8 }, (_, i) => ({
            business_id: business.id,
            number: i + 1,
            capacity: 4,
            status: 'available'
        }));
        const { data: created } = await supabaseClient.from('tables').insert(seed).select();
        data = created || [];
    }
    tables = data.map(r => ({ ...r, number: Number(r.number) || 0, capacity: Number(r.capacity) || 4 }));
}

async function loadMenuItems() {
    if (!supabaseClient || !business) return;
    const { data } = await supabaseClient.from('menu_items').select('*').eq('business_id', business.id).eq('is_active', true).order('sort_order');
    menuItems = data || [];
}

async function loadMenuCategories() {
    if (!supabaseClient || !business) return;
    const { data } = await supabaseClient.from('menu_categories').select('*').eq('business_id', business.id).eq('is_active', true).order('sort_order');
    menuCategories = data || [];
}

async function loadEmployees() {
    if (!supabaseClient || !business) return;
    const { data } = await supabaseClient.from('employees').select('*').eq('business_id', business.id).order('created_at');
    employees = data || [];
}

async function loadPaymentMethods() {
    if (!supabaseClient || !business) return;
    const { data } = await supabaseClient.from('payment_methods').select('*').eq('business_id', business.id).eq('is_active', true);
    if (data && data.length > 0) {
        paymentMethods = data;
        return;
    }
    const defaults = [
        { business_id: business.id, name: 'كاش', icon: 'fa-money-bill-wave', color: 'badge-success' },
        { business_id: business.id, name: 'بطاقة ائتمان', icon: 'fa-credit-card', color: 'badge-gold' },
        { business_id: business.id, name: 'محفظة إلكترونية', icon: 'fa-wallet', color: 'badge-info' }
    ];
    const { data: created } = await supabaseClient.from('payment_methods').insert(defaults).select();
    paymentMethods = created || defaults;
}

async function loadActiveOrders() {
    if (!supabaseClient || !business) return;
    const { data } = await supabaseClient
        .from('orders')
        .select('*')
        .eq('business_id', business.id)
        .in('status', ['pending', 'preparing', 'ready', 'paid'])
        .order('created_at', { ascending: false });

    orders = {};
    (data || []).forEach(order => {
        orders[order.id] = order;
        if (!orderStatus[order.id]) {
            orderStatus[order.id] = order.status || 'pending';
        }
    });
    return data || [];
}

// ============================================================
// DASHBOARD
// ============================================================
async function renderDashboard() {
    const activeOrders = Object.values(orders).filter(o => o.status !== 'completed' && o.status !== 'cancelled' && o.status !== 'paid');
    const occupiedTables = tables.filter(t => t.status === 'occupied' || t.status === 'ready_to_serve');
    const availableTables = tables.filter(t => t.status === 'available');

    let revenue = 0;
    let totalExpenses = 0;
    let expensesList = [];

    if (supabaseClient && currentShift && !currentShift.id.toString().startsWith('temp_')) {
        const { data: completedOrders, error: revenueError } = await supabaseClient
            .from('orders')
            .select('total')
            .eq('business_id', business.id)
            .eq('status', 'paid')
            .gte('created_at', currentShift.opened_at);

        if (revenueError) {
            console.error('Error loading revenue:', revenueError.message || revenueError);
        } else {
            revenue = (completedOrders || []).reduce((sum, o) => sum + (Number(o.total) || 0), 0);
        }

        const { data: expenses, error: expensesError } = await supabaseClient
            .from('expenses')
            .select('id, description, amount, created_at')
            .eq('shift_id', currentShift.id)
            .order('created_at', { ascending: false });

        if (expensesError) {
            console.error('Error loading expenses:', expensesError.message || expensesError);
        } else {
            expensesList = expenses || [];
            totalExpenses = expensesList.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
        }
    } else if (currentShift && currentShift.id.toString().startsWith('temp_')) {
        console.warn('الشيفت لسه مش متسجل في قاعدة البيانات (temp shift) - الإيراد والمصروفات مش هتتحسب لحد ما يتحل سبب فشل فتح الشيفت في Supabase.');
    }

    const canViewRevenue = hasPermission('view_revenue') || currentUser?.type === 'owner';
    const revenueCard = document.querySelector('.stat-card.revenue');
    if (revenueCard) {
        revenueCard.style.display = canViewRevenue ? 'block' : 'none';
    }

    const canViewExpenses = hasPermission('view_expenses') || currentUser?.type === 'owner';
    const expensesCard = document.getElementById('dashExpensesCard');
    const expensesListEl = document.getElementById('dashExpensesList');
    if (expensesCard) {
        expensesCard.style.display = canViewExpenses ? 'block' : 'none';
    }
    if (expensesListEl) {
        const expensesSectionTitle = expensesListEl.previousElementSibling;
        if (!canViewExpenses) {
            expensesListEl.style.display = 'none';
            if (expensesSectionTitle) expensesSectionTitle.style.display = 'none';
        } else {
            expensesListEl.style.display = 'block';
            if (expensesSectionTitle) expensesSectionTitle.style.display = 'block';
            expensesListEl.innerHTML = expensesList.length
                ? expensesList.map(e => `
                    <div class="list-row">
                        <div class="row-title">${escapeHtml(e.description || '-')}</div>
                        <div class="row-value mono" style="color:var(--danger);">${money(Number(e.amount) || 0)}</div>
                        ${hasPermission('delete_expense') && e.id ? `<button class="btn btn-ghost" aria-label="delete" onclick="deleteExpense('${safeId(e.id)}')"><i class="fa-solid fa-trash" style="color:var(--danger);"></i></button>` : ''}
                    </div>
                `).join('')
                : `<div class="empty" style="padding:12px;">${t('no_expenses')}</div>`;
        }
    }

    document.getElementById('dashRevenue').textContent = money(revenue);
    document.getElementById('dashExpenses').textContent = money(totalExpenses);
    document.getElementById('dashActiveOrders').textContent = activeOrders.length;
    document.getElementById('dashOccupiedTables').textContent = occupiedTables.length;
    document.getElementById('dashAvailableTables').textContent = availableTables.length;
}

// ============================================================
// TABLES
// ============================================================
async function renderTables() {
    renderReadyStrip();
    renderExtOrders();
    const grid = document.getElementById('tablesGrid');
    if (!grid) return;
    grid.innerHTML = '';

    for (const table of tables) {
        try {
            const activeOrder = Object.values(orders).find(o =>
                o.table_id === table.id &&
                o.status !== 'completed' &&
                o.status !== 'cancelled' &&
                o.status !== 'paid'
            );

            let finalStatus = table.status;

            if (activeOrder) {
                if (activeOrder.status === 'ready') {
                    finalStatus = 'ready_to_serve';
                } else {
                    finalStatus = 'occupied';
                }
                if (table.status !== finalStatus) {
                    await supabaseClient.from('tables').update({ status: finalStatus }).eq('id', table.id);
                    table.status = finalStatus;
                }
            } else if (table.status === 'occupied' || table.status === 'ready_to_serve') {
                finalStatus = 'available';
                await supabaseClient.from('tables').update({ status: 'available' }).eq('id', table.id);
                table.status = 'available';
            } else if (table.status === 'reserved') {
                finalStatus = 'reserved';
            }

            const statusMap = {
                available: { label: t('available'), class: 'available' },
                occupied: { label: t('occupied'), class: 'occupied' },
                reserved: { label: t('reserved'), class: 'reserved' },
                ready_to_serve: { label: t('ready_to_serve'), class: 'ready_to_serve' }
            };

            const s = statusMap[finalStatus] || statusMap.available;

            const card = document.createElement('div');
            card.className = `table-card ${s.class}`;
            card.onclick = () => openTableSheet(table.id);

            const badge = finalStatus !== 'available' ?
                `<span class="table-badge ${finalStatus === 'ready_to_serve' ? 'badge-ready-table' : ''}">${s.label}</span>` :
                '';

            card.innerHTML = `${badge}<div class="table-num">${escapeHtml(table.number)}</div><div class="table-status">${s.label}</div><div class="table-capacity">${table.capacity || 4} ${t('persons')}</div>`;
            attachRsvMarker(card, table);
            grid.appendChild(card);
        } catch (error) {
            console.error('Error rendering table:', error);
        }
    }
}

// ============================================================
// KITCHEN
// ============================================================
function renderKitchenOrders() {
    const isChef = currentUser?.role === 'chef' || currentUser?.type === 'owner' || hasPermission('orders');

    if (!isChef) {
        document.getElementById('kitchenOrdersList').innerHTML = `<div class="empty"><i class="fa-solid fa-lock"></i>${t('error_permission')}</div>`;
        return;
    }

    const kitchenOrders = Object.values(orders).filter(o =>
        o.status === 'pending' || o.status === 'preparing'
    );

    const el = document.getElementById('kitchenOrdersList');

    if (kitchenOrders.length === 0) {
        el.innerHTML = `<div class="empty"><i class="fa-solid fa-utensils"></i>${t('no_kitchen_orders')}</div>`;
        return;
    }

    el.innerHTML = kitchenOrders.map(order => {
        const table = tables.find(t => t.id === order.table_id);
        const orderItems = order.order_items || [];
        const itemCount = orderItems.reduce((sum, i) => sum + (i.quantity || 0), 0);

        let itemsPreview = '';
        if (orderItems.length > 0) {
            itemsPreview = orderItems.slice(0, 3).map(item =>
                `${item.quantity}× ${escapeHtml(item.menu_items?.name || t('default_item'))}`
            ).join('، ');
            if (orderItems.length > 3) {
                itemsPreview += ` +${orderItems.length - 3} ${t('more')}`;
            }
        }
        const hasNotes = orderItems.some(item => item.notes);

        const statusLabelMap = {
            pending: t('pending'),
            preparing: t('preparing')
        };

        return `<div class="list-row" onclick="viewKitchenOrder('${safeId(order.id)}')" style="cursor:pointer; border-bottom:2px solid var(--border); padding:14px 4px;">
                            <div>
                                <div class="row-title" style="font-size:16px;">${escapeHtml(orderLabel(order))} ${hasNotes ? '<i class="fa-solid fa-note-sticky"></i>' : ''}</div>
                                <div class="row-sub">${itemCount} ${t('items')} · ${itemsPreview}</div>
                            </div>
                            <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
                                <span class="badge ${order.status === 'pending' ? 'badge-warning' : 'badge-info'}">${escapeHtml(statusLabelMap[order.status] || order.status)}</span>
                                <span style="font-size:11px; color:var(--text-muted);">${new Date(order.created_at).toLocaleTimeString()}</span>
                            </div>
                        </div>`;
    }).join('');
}

// ============================================================
// VIEW KITCHEN ORDER
// ============================================================
async function viewKitchenOrder(orderId) {
    window._activeKitchenOrderId = orderId;
    const order = Object.values(orders).find(o => o.id === orderId);
    if (!order) return;

    const { data: items } = await supabaseClient
        .from('order_items')
        .select('*, menu_items(*)')
        .eq('order_id', orderId);

    const table = tables.find(t => t.id === order.table_id);
    const body = document.getElementById('kitchenOrderBody');

    let itemsHtml = '';
    if (items && items.length > 0) {
        itemsHtml = items.map(item =>
            `<div class="order-item" style="padding:8px 0;">
                                <div>
                                    <div class="item-name" style="font-size:16px;">${escapeHtml(item.menu_items?.name || t('default_item'))}${item.is_addition ? ' <span class="badge badge-gold">جديد</span>' : ''}</div>
                                    <div class="item-details" style="font-size:14px; color:var(--text-secondary);">${item.quantity} ×</div>
                                    ${item.notes ? `<div class="item-note-display item-note-kitchen">${escapeHtml(item.notes)}</div>` : ''}
                                </div>
                            </div>`
        ).join('');
    }

    let actionButtons = '';
    if (order.status === 'pending') {
        actionButtons = `<button class="btn btn-primary btn-block" onclick="startPreparing('${safeId(orderId)}')"><i class="fa-solid fa-utensils"></i> ${t('start_preparing')}</button>`;
    } else if (order.status === 'preparing') {
        actionButtons = `<button class="btn btn-success btn-block" onclick="markAsReady('${safeId(orderId)}')"><i class="fa-solid fa-check"></i> ${t('ready_for_delivery')}</button>`;
    }

    body.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:12px;">
                            <span class="badge badge-gold" style="font-size:14px;">${escapeHtml(orderLabel(order))}</span>
                            <span class="badge ${order.status === 'pending' ? 'badge-warning' : 'badge-info'}" style="font-size:14px;">${order.status === 'pending' ? t('pending') : t('preparing')}</span>
                        </div>
                        <div style="background:var(--bg-input);border-radius:var(--radius-sm);padding:12px;margin-bottom:12px;">${itemsHtml}</div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            ${actionButtons}
                            <button class="btn btn-ghost" style="flex:1;" onclick="closeSheet('kitchenOrderOverlay')">${t('close')}</button>
                        </div>`;

    openSheet('kitchenOrderOverlay');
}

// ============================================================
// ORDER WORKFLOW
// ============================================================
async function startPreparing(orderId) {
    if (currentUser?.role !== 'chef' && currentUser?.type !== 'owner' && !hasPermission('orders')) {
        showToast(t('error_permission'), 'error');
        return;
    }
    try {
        await supabaseClient.from('orders').update({ status: 'preparing' }).eq('id', orderId);
        orderStatus[orderId] = 'preparing';
        showToast(t('preparing_started'), 'info');
        await loadActiveOrders();
        renderKitchenOrders();
        renderTables();
        renderDashboard();
        closeSheet('kitchenOrderOverlay');
    } catch (e) {
        showToast(t('error_general'), 'error');
    }
}

async function markAsReady(orderId) {
    if (currentUser?.role !== 'chef' && currentUser?.type !== 'owner' && !hasPermission('orders')) {
        showToast(t('error_permission'), 'error');
        return;
    }
    try {
        await supabaseClient.from('orders').update({ status: 'ready' }).eq('id', orderId);
        orderStatus[orderId] = 'ready';

        const order = Object.values(orders).find(o => o.id === orderId);
        const table = tables.find(t => t.id === order?.table_id);
        
        // فقط إشعار نصي للشيف
        showToast(`تم تجهيز طلب ${orderLabel(order || {})}`, 'success');

        await loadActiveOrders();
        renderKitchenOrders();
        renderTables();
        renderDashboard();
        closeSheet('kitchenOrderOverlay');

    } catch (e) {
        showToast(t('error_general'), 'error');
    }
}

// ============================================================
// TABLE SHEET
// ============================================================
function openTableSheet(tableId) {
    _extDraft = null;
    window._activeTableId = tableId;
    const table = tables.find(t => t.id === tableId);
    if (!table) return;

    const activeOrder = Object.values(orders).find(o =>
        o.table_id === tableId &&
        o.status !== 'completed' &&
        o.status !== 'cancelled' &&
        o.status !== 'paid'
    );

    if (!activeOrder) {
        if (!hasPermission('create_orders')) {
            showToast(t('error_permission'), 'error');
            return;
        }

        if (table.status === 'occupied' || table.status === 'ready_to_serve') {
            supabaseClient.from('tables').update({ status: 'available' }).eq('id', tableId).catch(() => {});
            table.status = 'available';
        }

        document.getElementById('tableSheetTitle').textContent = `${t('table')} ${table.number} (${table.capacity || 4} ${t('persons')})`;
        const body = document.getElementById('tableSheetBody');

        body.innerHTML = `<div class="section-title">${t('menu')}</div>
                            <div class="menu-quick-add" id="menuItemsForTable">
                                ${menuItems.length === 0 ? '<div class="empty" style="padding:10px;">' + t('no_items') + '</div>' : ''}
                            </div>
                            <div id="tableOrderItems"></div>
                            <div style="display:flex;gap:8px;margin-top:12px;">
                                <button class="btn btn-primary" style="flex:1;" onclick="createOrder('${safeId(tableId)}')"><i class="fa-solid fa-check"></i> ${t('confirm_order')}</button>
                                <button class="btn btn-ghost" style="flex:1;" onclick="closeSheet('tableOverlay')">${t('cancel')}</button>
                            </div>
                            <div class="error-text" id="tableSheetError"></div>`;

        const menuContainer = document.getElementById('menuItemsForTable');
        if (menuItems.length > 0) {
            menuItems.slice(0, 12).forEach(item => {
                const btn = document.createElement('button');
                btn.className = 'btn btn-outline btn-sm';
                btn.innerHTML = `${escapeHtml(item.name)} ${money(item.price)}`;
            if (item.is_available === false) { btn.disabled = true; btn.style.opacity = '0.5'; btn.innerHTML += ' — غير متوفر'; }
                btn.onclick = () => addItemToOrder(item);
                menuContainer.appendChild(btn);
            });
        }

        _orderItems = [];
        renderTableOrderItems();
        openSheet('tableOverlay');
        return;
    }

    const status = orderStatus[activeOrder.id] || activeOrder.status || 'pending';
    const isReady = status === 'ready';
    const isPaid = status === 'paid';

    const subtotal = activeOrder.subtotal || activeOrder.total || 0;
    const serviceFee = subtotal * (serviceFeePercent / 100);
    const vat = (subtotal + serviceFee) * (vatPercent / 100);
    const total = subtotal + serviceFee + vat;

    let actionButtons = '';
    const isCashier = currentUser?.role === 'cashier' || currentUser?.type === 'owner' || hasPermission('payment');

    if (isReady && !isPaid && isCashier) {
        if (hasPermission('print_receipt')) {
            actionButtons = `<button class="btn btn-success" style="flex:1;" onclick="printReceipt('${safeId(activeOrder.id)}')"><i class="fa-solid fa-print"></i> ${t('print_receipt')}</button>
                                    <button class="btn btn-primary" style="flex:1;" onclick="showPaymentSheet('${safeId(activeOrder.id)}')"><i class="fa-solid fa-credit-card"></i> ${t('payment')}</button>`;
        } else {
            actionButtons = `<button class="btn btn-ghost" style="flex:1;" disabled><i class="fa-solid fa-print"></i> ${t('error_permission')}</button>
                                    <button class="btn btn-primary" style="flex:1;" onclick="showPaymentSheet('${safeId(activeOrder.id)}')"><i class="fa-solid fa-credit-card"></i> ${t('payment')}</button>`;
        }
    } else if (isPaid) {
        actionButtons = `<button class="btn btn-success" style="flex:1;" disabled><i class="fa-solid fa-check"></i> ${t('paid')}</button>`;
    } else if (!isReady && !isPaid) {
        if (currentUser?.role === 'chef' || currentUser?.type === 'owner' || hasPermission('orders')) {
            actionButtons = `<button class="btn btn-primary" style="flex:1;" onclick="startPreparing('${safeId(activeOrder.id)}')"><i class="fa-solid fa-utensils"></i> ${t('start_preparing')}</button>`;
        } else {
            actionButtons = `<button class="btn btn-ghost" style="flex:1;" disabled><i class="fa-solid fa-clock"></i> ${t('pending')}</button>`;
        }
    }

    if (!isPaid && hasPermission('create_orders')) {      // إضافة أصناف لنفس الطلب بدل ما نحاسب علطول
        actionButtons = `<button class="btn btn-outline" style="flex:1;" onclick="openAddItemsSheet('${safeId(activeOrder.id)}','${safeId(tableId)}')"><i class="fa-solid fa-plus"></i> إضافة أصناف</button>` + actionButtons;
    }

    const statusBadgeMap = {
        pending: 'badge-warning',
        preparing: 'badge-info',
        ready: 'badge-ready-table',
        paid: 'badge-paid',
        cancelled: 'badge-cancelled'
    };
    const statusLabelMap = {
        pending: t('pending'),
        preparing: t('preparing'),
        ready: t('ready_to_serve'),
        paid: t('paid'),
        cancelled: t('cancelled')
    };

    document.getElementById('tableSheetTitle').textContent = `${t('table')} ${table.number} (${table.capacity || 4} ${t('persons')})`;
    const body = document.getElementById('tableSheetBody');

    body.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:12px;">
                            <span class="badge badge-gold">${t('order')} #${activeOrder.id.slice(0, 8)}</span>
                            <span class="badge ${statusBadgeMap[status] || 'badge-warning'}">${escapeHtml(statusLabelMap[status] || status)}</span>
                        </div>
                        <div id="orderItemsList"><div class="empty" style="padding:10px;">${t('loading')}</div></div>
                        
                        <div style="background:var(--bg-input);border-radius:var(--radius-sm);padding:10px 14px;margin:8px 0;">
                            <div style="display:flex;justify-content:space-between;padding:3px 0;font-size:13px;color:var(--text-secondary);">
                                <span>${t('subtotal')}</span>
                                <span>${money(subtotal)}</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;padding:3px 0;font-size:13px;color:var(--text-secondary);">
                                <span>${t('service_fee')} (${serviceFeePercent}%)</span>
                                <span>${money(serviceFee)}</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;padding:3px 0;font-size:13px;color:var(--text-secondary);">
                                <span>${t('vat')} (${vatPercent}%)</span>
                                <span>${money(vat)}</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;padding:6px 0 0 0;border-top:2px solid var(--border);font-weight:700;font-size:16px;color:var(--text-primary);">
                                <span>${t('total')}</span>
                                <span style="color:var(--primary-dark);">${money(total)}</span>
                            </div>
                        </div>
                        
                        <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
                            ${actionButtons}
                            <button class="btn btn-ghost" style="flex:1;" onclick="closeSheet('tableOverlay')">${t('back')}</button>
                        </div>
                        <div class="error-text" id="tableSheetError"></div>`;

    loadOrderItems(activeOrder.id);
    openSheet('tableOverlay');
}

// ============================================================
// ORDER CREATION
// ============================================================
function addItemToOrder(item) {
    const existing = _orderItems.find(i => i.menu_item_id === item.id && !i.note);
    if (existing) {
        existing.quantity += 1;
        existing.total = existing.quantity * existing.unit_price;
    } else {
        _orderItems.push({
            menu_item_id: item.id,
            name: item.name,
            unit_price: item.price,
            quantity: 1,
            total: item.price,
            note: ''
        });
    }
    renderTableOrderItems();
    showToast(t('item_added_to_order', { name: item.name }), 'success');
}

function updateTableOrderItemNote(index, value) {
    const item = _orderItems[index];
    if (!item) return;
    item.note = sanitizeNote(value);
}

function renderTableOrderItems() {
    const container = document.getElementById('tableOrderItems');
    if (!container) return;

    if (_orderItems.length === 0) {
        container.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:12px;">لم يتم إضافة أي صنف</div>';
        return;
    }

    const total = _orderItems.reduce((sum, i) => sum + i.total, 0);
    container.innerHTML = `${_orderItems.map((item, index) =>
                    `<div class="order-item">
                                <div style="flex:1;">
                                    <div class="item-name">${escapeHtml(item.name)}</div>
                                    <div class="item-details">
                                        ${item.quantity} × ${money(item.unit_price)}
                                        <button class="btn btn-xs" style="background:var(--danger);color:#fff;border:none;border-radius:6px;cursor:pointer;margin-right:8px;" onclick="removeTableOrderItem(${index})"><i class="fa-solid fa-minus"></i></button>
                                        <button class="btn btn-xs" style="background:var(--success);color:#fff;border:none;border-radius:6px;cursor:pointer;margin-right:4px;" onclick="addTableOrderItem(${index})"><i class="fa-solid fa-plus"></i></button>
                                    </div>
                                    <input type="text" class="item-note-input" maxlength="${MAX_NOTE_LENGTH}" placeholder="${t('item_note_placeholder')}" value="${escapeHtml(item.note || '')}" oninput="updateTableOrderItemNote(${index}, this.value)">
                                </div>
                                <div class="item-price">${money(item.total)}</div>
                            </div>`
                ).join('')}
                        <div style="display:flex;justify-content:space-between;padding:8px 0;border-top:2px solid var(--border-light);font-weight:700;">
                            <span>${t('total')}</span>
                            <span style="color:var(--primary-dark);">${money(total)}</span>
                        </div>`;
}

function removeTableOrderItem(index) {
    const item = _orderItems[index];
    if (!item) return;
    if (item.quantity > 1) {
        item.quantity -= 1;
        item.total = item.quantity * item.unit_price;
    } else {
        _orderItems.splice(index, 1);
    }
    renderTableOrderItems();
}

function addTableOrderItem(index) {
    const item = _orderItems[index];
    if (!item) return;
    item.quantity += 1;
    item.total = item.quantity * item.unit_price;
    renderTableOrderItems();
}

async function createOrder(tableId) {
    const errEl = document.getElementById('tableSheetError');
    if (_orderItems.length === 0) { errEl.textContent = t('error_no_items'); return; }
    try {
        const id = await rpc('staff_create_order', {
            p_table: tableId,
            p_items: _orderItems.map(i => ({ id: i.menu_item_id, quantity: i.quantity, note: sanitizeNote(i.note) }))
        });
        orderStatus[id] = 'pending';
        _orderItems = [];
        closeSheet('tableOverlay');
        showToast(t('order_created'), 'success');
        await loadActiveOrders();
        renderTables(); renderKitchenOrders(); renderDashboard();
    } catch (e) {
        console.error('Error creating order');
        errEl.textContent = t('error_general');
    }
}

async function loadOrderItems(orderId) {
    if (!supabaseClient) return;
    const { data: items } = await supabaseClient
        .from('order_items')
        .select('*, menu_items(*)')
        .eq('order_id', orderId);

    const listEl = document.getElementById('orderItemsList');

    if (!items || items.length === 0) {
        listEl.innerHTML = '<div class="empty" style="padding:10px;">' + t('no_items') + '</div>';
        return;
    }

    listEl.innerHTML = items.map(item =>
        `<div class="order-item">
                            <div>
                                <div class="item-name">${escapeHtml(item.menu_items?.name || t('default_item'))}${item.is_addition ? ' <span class="badge badge-gold">جديد</span>' : ''}</div>
                                <div class="item-details">${item.quantity} × ${money(item.unit_price)}</div>
                                ${item.notes ? `<div class="item-note-display">${escapeHtml(item.notes)}</div>` : ''}
                            </div>
                            <div class="item-price">${money(item.total)}</div>
                        </div>`
    ).join('');
}

function showPaymentSheet(orderId) {
    const order = Object.values(orders).find(o => o.id === orderId);
    if (!order) return;

    const __c = calcTotals(order);
    const subtotal = __c.sub, serviceFee = __c.svc, vat = __c.vat, deliveryFee = __c.fee, total = __c.total;

    const body = document.getElementById('tableSheetBody');
    body.innerHTML = `<div style="text-align:center;margin:12px 0;">
                            <div style="font-size:32px;font-weight:900;color:var(--primary-dark);">${money(total)}</div>
                            <div style="font-size:13px;color:var(--text-muted);">${t('total')}</div>
                        </div>
                        <div class="section-title">${t('select_payment')}</div>
                        <div class="payment-options" id="paymentOptions">
                            ${paymentMethods.map(pm => `<div class="payment-option" onclick="selectPaymentMethod('${safeId(pm.id)}')" data-id="${safeId(pm.id)}"><i class="fa-solid ${safeIcon(pm.icon)}"></i><span>${escapeHtml(pm.name)}</span></div>`).join('')}
                        </div>
                        <div style="display:flex;gap:8px;margin-top:12px;">
                            <button class="btn btn-primary" style="flex:1;" id="confirmPaymentBtn" onclick="confirmPaymentAndClose('${safeId(orderId)}')" disabled><i class="fa-solid fa-check"></i> ${t('payment')}</button>
                            <button class="btn btn-ghost" style="flex:1;" onclick="closeSheet('tableOverlay')">${t('back')}</button>
                        </div>
                        <div class="error-text" id="paymentError"></div>`;
}

function selectPaymentMethod(pmId) {
    selectedPaymentMethod = pmId;
    document.querySelectorAll('.payment-option').forEach(el => {
        el.classList.toggle('selected', el.dataset.id === pmId);
    });
    document.getElementById('confirmPaymentBtn').disabled = false;
}

async function printReceipt(orderId) {
    if (!hasPermission('print_receipt')) {
        showToast(t('error_permission'), 'error');
        return;
    }

    const order = Object.values(orders).find(o => o.id === orderId);
    if (!order) return;

    const __c = calcTotals(order);
    const subtotal = __c.sub, serviceFee = __c.svc, vat = __c.vat, deliveryFee = __c.fee, total = __c.total;

    const { data: items } = await supabaseClient
        .from('order_items')
        .select('*, menu_items(*)')
        .eq('order_id', orderId);

    const table = tables.find(t => t.id === order.table_id);

    let itemsHtml = '';
    if (items && items.length > 0) {
        itemsHtml = items.map(item =>
            `<div style="padding:4px 0;font-size:13px;border-bottom:1px solid #eee;">
                                <div style="display:flex;justify-content:space-between;">
                                    <span>${escapeHtml(item.menu_items?.name || t('default_item'))} × ${item.quantity}</span>
                                    <span>${money(item.unit_price * item.quantity)}</span>
                                </div>
                                ${item.notes ? `<div style="color:#888;font-size:11px;">${escapeHtml(item.notes)}</div>` : ''}
                            </div>`
        ).join('');
    }

    const receiptHTML = `<div style="font-family:var(--font);max-width:320px;margin:0 auto;padding:16px;background:#fff;color:#1A1A2E;border-radius:8px;direction:rtl;">
                            <div style="text-align:center;border-bottom:2px dashed #ddd;padding-bottom:10px;">
                                <div style="font-size:20px;font-weight:900;color:var(--primary-dark);">${escapeHtml(business.name)}</div>
                                <div style="font-size:11px;color:#888;">${escapeHtml(business.code)}</div>
                                <div style="font-size:11px;color:#888;">${t('order')} #${order.id.slice(0, 8)}</div>
                                <div style="font-size:11px;color:#888;">${escapeHtml(orderLabel(order))}</div>
                                ${isExt(order) && (order.customer_name || order.customer_phone) ? `<div style="font-size:11px;color:#888;">${escapeHtml(order.customer_name || '')} ${escapeHtml(order.customer_phone || '')}</div>` : ''}
                                ${order.delivery_address ? `<div style="font-size:11px;color:#888;">${escapeHtml(order.zone_name || '')} ${escapeHtml(order.delivery_address)}</div>` : ''}
                            </div>
                            <div style="padding:10px 0;border-bottom:1px dashed #ddd;">${itemsHtml}</div>
                            <div style="padding:8px 0;">
                                <div style="display:flex;justify-content:space-between;padding:3px 0;font-size:14px;">
                                    <span>${t('subtotal')}</span>
                                    <span>${money(subtotal)}</span>
                                </div>
                                <div style="display:flex;justify-content:space-between;padding:3px 0;font-size:13px;color:#666;">
                                    <span>${t('service_fee')} (${__c.r.svc}%)</span>
                                    <span>${money(serviceFee)}</span>
                                </div>
                                <div style="display:flex;justify-content:space-between;padding:3px 0;font-size:13px;color:#666;">
                                    <span>${t('vat')} (${__c.r.vat}%)</span>
                                    <span>${money(vat)}</span>
                                </div>
                                ${deliveryFee ? `<div style="display:flex;justify-content:space-between;padding:3px 0;font-size:13px;color:#666;"><span>${t('ot_delivery_fee')}</span><span>${money(deliveryFee)}</span></div>` : ''}
                                <div style="display:flex;justify-content:space-between;padding:6px 0 0 0;border-top:2px solid var(--primary);font-weight:700;font-size:18px;color:var(--primary-dark);">
                                    <span>${t('total')}</span>
                                    <span>${money(total)}</span>
                                </div>
                            </div>
                            <div style="text-align:center;border-top:2px dashed #ddd;padding-top:10px;font-size:12px;color:#888;">شكراً لزيارتكم </div>
                        </div>`;

    const printWindow = window.open('', '_blank', 'width=400,height=600');
    if (printWindow) {
        printWindow.document.write(`<html><head><title>${t('print_receipt')}</title>
                            <style>body{font-family:'Cairo',sans-serif;margin:0;padding:20px;background:#f5f5f5;}</style>
                            </head><body>${receiptHTML}
                            <div style="text-align:center;margin-top:12px;">
                                <button onclick="window.print()" style="padding:10px 30px;background:#E8B84B;border:none;border-radius:8px;font-weight:700;cursor:pointer;">${t('print')}</button>
                                <button onclick="window.close()" style="padding:10px 30px;background:#eee;border:none;border-radius:8px;font-weight:700;cursor:pointer;margin-right:8px;">${t('close')}</button>
                            </div>
                            <script>setTimeout(() => { window.print(); }, 600);<\/script>
                            </body></html>`);
        printWindow.document.close();
    } else {
        showToast(t('error_general'), 'error');
    }
}

async function confirmPaymentAndClose(orderId) {
    const pm = document.querySelector('.payment-option.selected')?.dataset.id;
    const errEl = document.getElementById('paymentError');
    if (!pm) { errEl.textContent = t('error_general'); return; }
    try {
        await rpc('confirm_payment', { p_order: orderId, p_method: pm });
        orderStatus[orderId] = 'paid';
        closeSheet('tableOverlay');
        showToast(t('payment_success'), 'success');
        await loadActiveOrders();
        renderTables(); renderKitchenOrders(); renderDashboard();
    } catch (e) { errEl.textContent = t('payment_failed'); }
}

// ============================================================
// MENU MANAGEMENT
// ============================================================
const NA_BADGE = '<span style="color:var(--danger);font-size:12px;font-weight:700;">غير متوفر</span>';
function availabilityControl(item) {
    const off = item.is_available === false;
    if (!hasPermission('manage_menu')) return off ? NA_BADGE : '';
    return `<button class="btn btn-xs ${off ? 'btn-danger' : 'btn-ghost'}" onclick="toggleAvailability('${safeId(item.id)}')">${off ? 'غير متوفر' : 'متوفر'}</button>`;
}
let togglingItem = false;
async function toggleAvailability(id) {
    if (togglingItem) return;
    if (!hasPermission('manage_menu')) { showToast(t('error_permission'), 'error'); return; }
    const item = menuItems.find(i => i.id === id);
    if (!item || !requireOnline()) return;
    togglingItem = true;
    try {
        const next = item.is_available === false;
        const { data, error } = await supabaseClient.from('menu_items').update({ is_available: next }).eq('id', id).select('id');
        if (error || !data || !data.length) { showToast(t('error_general'), 'error'); return; }
        item.is_available = next;
        renderMenuView(); renderMenuManagement();
    } finally { togglingItem = false; }
}

function renderMenuView() {
    const el = document.getElementById('menuView');
    if (menuItems.length === 0) {
        el.innerHTML = `<div class="empty"><i class="fa-solid fa-utensils"></i>${t('no_items')}</div>`;
        return;
    }
    let html = '';
    if (menuCategories.length === 0) {
        menuItems.forEach(item => {
            const imageHtml = item.image_url ?
                `<img src="${safeImg(item.image_url)}" style="width:48px;height:48px;border-radius:8px;object-fit:cover;" onerror="this.style.display='none'">` :
                '';
            html += `<div style="background:var(--bg-card);border:1px solid var(--border-light);border-radius:var(--radius-md);padding:14px;margin-bottom:8px;display:flex;gap:14px;align-items:center;">
                                    ${imageHtml ? `<div style="flex-shrink:0;">${imageHtml}</div>` : ''}
                                    <div style="flex:1;">
                                        <div style="font-weight:700;">${escapeHtml(item.name)}</div>
                                        ${item.description ? `<div style="font-size:12px;color:var(--text-muted);">${escapeHtml(item.description)}</div>` : ''}
                                    </div>
                                    ${availabilityControl(item)}
<div style="font-weight:700;color:var(--primary-dark);">${money(item.price)}</div>
                                </div>`;
        });
    } else {
        menuCategories.forEach(cat => {
            const items = menuItems.filter(item => item.category_id === cat.id);
            if (items.length === 0) return;
            html += `<div style="margin-bottom:16px;">
                                    <div style="font-weight:700;font-size:16px;color:var(--primary-dark);margin-bottom:8px;">
                                        <i class="fa-solid ${safeIcon(cat.icon)}"></i> ${escapeHtml(cat.name)}
                                    </div>
                                    ${items.map(item => {
                                        const imageHtml = item.image_url ?
                                            `<img src="${safeImg(item.image_url)}" style="width:40px;height:40px;border-radius:8px;object-fit:cover;" onerror="this.style.display='none'">` :
                                            '';
                                        return `<div style="background:var(--bg-card);border:1px solid var(--border-light);border-radius:var(--radius-sm);padding:12px 16px;margin-bottom:6px;display:flex;gap:12px;align-items:center;">
                                                    ${imageHtml ? `<div style="flex-shrink:0;">${imageHtml}</div>` : ''}
                                                    <div style="flex:1;">
                                                        <div style="font-weight:600;">${escapeHtml(item.name)}</div>
                                                        ${item.description ? `<div style="font-size:11px;color:var(--text-muted);">${escapeHtml(item.description)}</div>` : ''}
                                                    </div>
                                                    ${availabilityControl(item)}
<div style="font-weight:700;color:var(--primary-dark);">${money(item.price)}</div>
                                                </div>`;
                                    }).join('')}
                                </div>`;
        });
    }
    el.innerHTML = html;
}

function renderMenuManagement() {
    const el = document.getElementById('menuManagementList');
    if (menuItems.length === 0) {
        el.innerHTML = `<div class="empty" style="padding:12px;">${t('no_items')}</div>`;
        return;
    }
    el.innerHTML = menuItems.map(item => {
        const cat = menuCategories.find(c => c.id === item.category_id);
        return `<div class="list-row">
                            <div>
                                <div class="row-title">${escapeHtml(item.name)}</div>
                                <div class="row-sub">${money(item.price)} ${cat ? '· ' + escapeHtml(cat.name) : ''} ${item.image_url ? '<i class="fa-solid fa-image"></i>' : ''}</div>
                            </div>
                            <div class="row-actions">
                                ${availabilityControl(item)}
                <button class="btn btn-ghost btn-xs" onclick="editMenuItem('${safeId(item.id)}')"><i class="fa-solid fa-pen"></i></button>
                                <button class="btn btn-danger btn-xs" onclick="deleteMenuItem('${safeId(item.id)}')"><i class="fa-solid fa-trash"></i></button>
                            </div>
                        </div>`;
    }).join('');
}

function openMenuItemSheet() {
    if (!hasPermission('manage_menu')) {
        showToast(t('error_permission'), 'error');
        return;
    }
    document.getElementById('editMenuItemId').value = '';
    document.getElementById('menuItemName').value = '';
    document.getElementById('menuItemPrice').value = '';
    document.getElementById('menuItemDesc').value = '';
    document.getElementById('menuItemImageInput').value = '';
    document.getElementById('menuItemImagePreview').style.display = 'none';
    document.getElementById('menuItemImageData').value = '';
    document.getElementById('menuItemActive').checked = true;
    document.getElementById('menuItemSheetTitle').textContent = t('add_item');
    document.getElementById('deleteMenuItemBtn').style.display = 'none';
    document.getElementById('menuItemError').textContent = '';

    const catSelect = document.getElementById('menuItemCategory');
    catSelect.innerHTML = '<option value="">' + t('no_categories') + '</option>';
    menuCategories.forEach(cat => {
        catSelect.innerHTML += `<option value="${safeId(cat.id)}">${escapeHtml(cat.name)}</option>`;
    });

    document.getElementById('saveMenuItemBtn').onclick = saveMenuItem;
    openSheet('menuItemOverlay');
}

function editMenuItem(itemId) {
    if (!hasPermission('manage_menu')) {
        showToast(t('error_permission'), 'error');
        return;
    }
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;
    document.getElementById('editMenuItemId').value = item.id;
    document.getElementById('menuItemName').value = item.name;
    document.getElementById('menuItemPrice').value = item.price;
    document.getElementById('menuItemDesc').value = item.description || '';
    document.getElementById('menuItemImageData').value = item.image_url || '';
    if (item.image_url) {
        document.getElementById('menuItemImagePreviewImg').src = item.image_url;
        document.getElementById('menuItemImagePreview').style.display = 'block';
    } else {
        document.getElementById('menuItemImagePreview').style.display = 'none';
    }
    document.getElementById('menuItemActive').checked = item.is_active !== false;
    document.getElementById('menuItemSheetTitle').textContent = t('edit');
    document.getElementById('deleteMenuItemBtn').style.display = 'flex';
    document.getElementById('menuItemError').textContent = '';

    const catSelect = document.getElementById('menuItemCategory');
    catSelect.innerHTML = '<option value="">' + t('no_categories') + '</option>';
    menuCategories.forEach(cat => {
        const selected = cat.id === item.category_id ? 'selected' : '';
        catSelect.innerHTML += `<option value="${safeId(cat.id)}" ${selected}>${escapeHtml(cat.name)}</option>`;
    });

    document.getElementById('saveMenuItemBtn').onclick = saveMenuItem;
    document.getElementById('deleteMenuItemBtn').onclick = () => deleteMenuItem(itemId);
    openSheet('menuItemOverlay');
}

async function saveMenuItem() {
    if (!requireOnline()) return;
    const id = document.getElementById('editMenuItemId').value;
    const name = document.getElementById('menuItemName').value.trim();
    const price = parseFloat(document.getElementById('menuItemPrice').value);
    const description = document.getElementById('menuItemDesc').value.trim();
    const image_data = document.getElementById('menuItemImageData').value;
    const category_id = document.getElementById('menuItemCategory').value || null;
    const is_active = document.getElementById('menuItemActive').checked;
    const errEl = document.getElementById('menuItemError');

    if (!name || isNaN(price) || price < 0) { errEl.textContent = t('error_general'); return; }
    if (!supabaseClient) { errEl.textContent = t('error_connection'); return; }

    try {
        const data = { name, price, description, image_url: image_data || null, category_id, is_active };
        if (id) {
            await supabaseClient.from('menu_items').update(data).eq('id', id);
            showToast(t('item_updated'), 'success');
        } else {
            data.business_id = business.id;
            await supabaseClient.from('menu_items').insert(data);
            showToast(t('item_added'), 'success');
        }
        closeSheet('menuItemOverlay');
        await loadMenuItems();
        renderMenuView();
        renderMenuManagement();
        renderSettings();
    } catch (e) {
        errEl.textContent = t('error_general');
    }
}

async function deleteMenuItem(itemId) {
    if (!requireOnline()) return;
    if (!hasPermission('manage_menu')) {
        showToast(t('error_permission'), 'error');
        return;
    }
    if (!confirm(t('delete') + '؟')) return;
    if (!supabaseClient) return;
    try {
        await supabaseClient.from('menu_items').delete().eq('id', itemId);
        showToast(t('item_deleted'), 'success');
        closeSheet('menuItemOverlay');
        await loadMenuItems();
        renderMenuView();
        renderMenuManagement();
        renderSettings();
    } catch (e) {
        showToast(t('error_general'), 'error');
    }
}

function openCategorySheet() {
    if (!hasPermission('manage_menu')) {
        showToast(t('error_permission'), 'error');
        return;
    }
    document.getElementById('categoryName').value = '';
    document.getElementById('categoryIcon').value = 'fa-utensils';
    document.getElementById('categoryError').textContent = '';
    document.getElementById('saveCategoryBtn').onclick = saveCategory;
    openSheet('categoryOverlay');
}

async function saveCategory() {
    if (!requireOnline()) return;
    const name = document.getElementById('categoryName').value.trim();
    const icon = document.getElementById('categoryIcon').value;
    const errEl = document.getElementById('categoryError');
    
    if (!name) { 
        errEl.textContent = 'أدخل اسم التصنيف';
        return; 
    }
    
    if (!supabaseClient) { 
        errEl.textContent = t('error_connection');
        return; 
    }
    
    try {
        const { data, error } = await supabaseClient.from('menu_categories').insert({
            business_id: business.id,
            name: name,
            icon: icon,
            is_active: true,
            sort_order: menuCategories.length + 1
        }).select();
        
        if (error) throw error;
        
        showToast('تم إضافة التصنيف بنجاح!', 'success');
        closeSheet('categoryOverlay');
        await loadMenuCategories();
        renderMenuView();
        renderMenuManagement();
        renderSettings();
        renderMenuCategoriesList();
    } catch (e) { 
        errEl.textContent = t('error_general');
        console.error(e);
    }
}

function renderMenuCategoriesList() {
    const container = document.getElementById('settingsCategoriesList');
    if (!container) return;
    
    if (menuCategories.length === 0) {
        container.innerHTML = `<div class="empty" style="padding:12px;">${t('no_categories')}</div>`;
        return;
    }
    
    container.innerHTML = menuCategories.map(cat => `
        <div class="list-row">
            <div>
                <div class="row-title"><i class="fa-solid ${safeIcon(cat.icon)}"></i> ${escapeHtml(cat.name)}</div>
                <div class="row-sub">${cat.is_active ? 'نشط' : 'موقف'}</div>
            </div>
            <div class="row-actions">
                <button class="btn btn-danger btn-xs" onclick="deleteCategory('${safeId(cat.id)}')"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    `).join('');
}

async function deleteCategory(categoryId) {
    if (!requireOnline()) return;
    if (!confirm('متأكد من حذف هذا التصنيف؟')) return;
    if (!supabaseClient) return;
    
    try {
        await supabaseClient.from('menu_categories').delete().eq('id', categoryId);
        showToast('تم حذف التصنيف', 'success');
        await loadMenuCategories();
        renderMenuView();
        renderMenuManagement();
        renderSettings();
        renderMenuCategoriesList();
    } catch (e) {
        showToast(t('error_general'), 'error');
    }
}

// ============================================================
// EXPENSE
// ============================================================
function openExpenseSheet() {
    if (!hasPermission('add_expense')) {
        showToast(t('error_permission'), 'error');
        return;
    }
    document.getElementById('expenseDesc').value = '';
    document.getElementById('expenseAmount').value = '';
    document.getElementById('expenseError').textContent = '';
    document.getElementById('saveExpenseBtn').onclick = saveExpense;
    openSheet('expenseOverlay');
}

let savingExpense = false;
async function saveExpense() {
    if (savingExpense) return;
    if (!hasPermission('add_expense')) { showToast(t('error_permission'), 'error'); return; }
    const btn = document.getElementById('saveExpenseBtn');
    savingExpense = true; btn.disabled = true;
    try { await doSaveExpense(); }
    finally { savingExpense = false; btn.disabled = false; }
}

let deletingExpense = false;
async function deleteExpense(id) {
    if (deletingExpense) return;
    if (!hasPermission('delete_expense')) { showToast(t('error_permission'), 'error'); return; }
    if (!requireOnline() || !currentShift) return;
    if (!confirm(currentLang_isEn() ? 'Delete this expense?' : 'متأكد إنك عايز تمسح المصروف ده؟')) return;
    deletingExpense = true;
    try {
        const { data, error } = await supabaseClient.from('expenses').delete()
            .eq('id', id).eq('shift_id', currentShift.id).select();
        if (error || !data || !data.length) { showToast(t('error_general'), 'error'); return; }
        await renderDashboard();
    } finally { deletingExpense = false; }
}
function currentLang_isEn() { return document.documentElement.lang === 'en'; }

async function doSaveExpense() {
    const description = document.getElementById('expenseDesc').value.trim();
    const amount = parseFloat(document.getElementById('expenseAmount').value);
    const errEl = document.getElementById('expenseError');
    if (!description || isNaN(amount) || amount <= 0) { errEl.textContent = t('error_general'); return; }
    if (!supabaseClient || !currentShift) { errEl.textContent = t('error_general'); return; }
    try {
        const { error } = await supabaseClient.from('expenses').insert({
            business_id: business.id,
            shift_id: currentShift.id,
            description,
            amount
        });
        if (error) {
            console.error('Expense insert failed:', error.message || error);
            errEl.textContent = t('error_general');
            return;
        }
        showToast(t('expense_added'), 'success');
        closeSheet('expenseOverlay');
        renderDashboard();
        document.getElementById('expenseDesc').value = '';
        document.getElementById('expenseAmount').value = '';
    } catch (e) {
        console.error('Expense insert exception:', e);
        errEl.textContent = t('error_general');
    }
}

// ============================================================
// PAYMENT METHOD
// ============================================================
function openPaymentMethodSheet() {
    document.getElementById('editPaymentMethodId').value = '';
    document.getElementById('paymentMethodName').value = '';
    document.getElementById('paymentMethodIcon').value = 'fa-money-bill-wave';
    document.getElementById('paymentMethodSheetTitle').textContent = t('add_payment_method');
    document.getElementById('deletePaymentMethodBtn').style.display = 'none';
    document.getElementById('paymentMethodError').textContent = '';
    document.getElementById('savePaymentMethodBtn').onclick = savePaymentMethod;
    openSheet('paymentMethodOverlay');
}

async function savePaymentMethod() {
    if (!requireOnline()) return;
    const name = document.getElementById('paymentMethodName').value.trim();
    const icon = document.getElementById('paymentMethodIcon').value;
    const errEl = document.getElementById('paymentMethodError');
    if (!name) { errEl.textContent = t('error_general'); return; }
    if (!supabaseClient) { errEl.textContent = t('error_connection'); return; }
    try {
        await supabaseClient.from('payment_methods').insert({
            business_id: business.id,
            name: name,
            icon: icon,
            is_active: true
        });
        showToast(t('payment_method_added'), 'success');
        closeSheet('paymentMethodOverlay');
        await loadPaymentMethods();
        renderSettings();
    } catch (e) { errEl.textContent = t('error_general'); }
}

// ============================================================
// EMPLOYEE MANAGEMENT
// ============================================================
function openEmployeeSheet() {
    document.getElementById('editEmployeeId').value = '';
    document.getElementById('employeeName').value = '';
    document.getElementById('employeePin').value = '';
    document.getElementById('employeeRole').value = 'waiter';
    document.getElementById('deleteEmployeeBtn').style.display = 'none';
    document.getElementById('employeeError').textContent = '';

    setDefaultPermissions('waiter');

    document.getElementById('saveEmployeeBtn').onclick = saveEmployee;
    openSheet('employeeOverlay');
}

function setDefaultPermissions(role) {
    const defaults = {
        waiter: {
            dashboard: false, tables: true, orders: false, menu: false, settings: false,
            create_orders: true, add_expense: false, delete_expense: false, close_shift: false, print_receipt: true,
            manage_menu: false, view_revenue: false, view_expenses: false
        },
        chef: {
            dashboard: false, tables: false, orders: true, menu: false, settings: false,
            create_orders: false, add_expense: false, delete_expense: false, close_shift: false, print_receipt: false,
            manage_menu: false, view_revenue: false, view_expenses: false
        },
        cashier: {
            dashboard: true, tables: true, orders: true, menu: false, settings: false,
            create_orders: true, add_expense: true, delete_expense: false, close_shift: true, print_receipt: true,
            manage_menu: false, view_revenue: true, view_expenses: true
        },
        admin: {
            dashboard: true, tables: true, orders: true, menu: true, settings: true,
            create_orders: true, add_expense: true, delete_expense: false, close_shift: true, print_receipt: true,
            manage_menu: true, view_revenue: true, view_expenses: true
        }
    };

    const perms = defaults[role] || defaults.waiter;
    document.getElementById('permDashboard').checked = perms.dashboard;
    document.getElementById('permTables').checked = perms.tables;
    document.getElementById('permOrders').checked = perms.orders;
    document.getElementById('permMenu').checked = perms.menu;
    document.getElementById('permSettings').checked = perms.settings;
    document.getElementById('permCreateOrders').checked = perms.create_orders;
    document.getElementById('permAddExpense').checked = perms.add_expense;
    document.getElementById('permDeleteExpense').checked = perms.delete_expense === true;
    document.getElementById('permDeliveryCash').checked = perms.delivery_cash === true;
    document.getElementById('permCloseShift').checked = perms.close_shift;
    document.getElementById('permPrintReceipt').checked = perms.print_receipt;
    document.getElementById('permManageMenu').checked = perms.manage_menu;
    document.getElementById('permViewRevenue').checked = perms.view_revenue;
    document.getElementById('permViewExpenses').checked = perms.view_expenses;
    document.getElementById('permAddReservation').checked = false;
}

document.addEventListener('DOMContentLoaded', function() {
    const roleSelect = document.getElementById('employeeRole');
    if (roleSelect) {
        roleSelect.addEventListener('change', function() {
            const isEdit = document.getElementById('editEmployeeId').value !== '';
            if (!isEdit) {
                setDefaultPermissions(this.value);
            }
        });
    }
});

function editEmployee(empId) {
    const emp = employees.find(e => e.id === empId);
    if (!emp) return;

    document.getElementById('editEmployeeId').value = emp.id;
    document.getElementById('employeeName').value = emp.name;
    document.getElementById('employeePin').value = '';
    document.getElementById('employeeRole').value = emp.role || 'waiter';
    document.getElementById('deleteEmployeeBtn').style.display = 'flex';
    document.getElementById('employeeError').textContent = '';

    const perms = emp.permissions || {};
    document.getElementById('permDashboard').checked = perms.dashboard !== false;
    document.getElementById('permTables').checked = perms.tables !== false;
    document.getElementById('permOrders').checked = perms.orders !== false;
    document.getElementById('permMenu').checked = perms.menu !== false;
    document.getElementById('permSettings').checked = perms.settings === true;
    document.getElementById('permCreateOrders').checked = perms.create_orders !== false;
    document.getElementById('permAddExpense').checked = perms.add_expense === true;
    document.getElementById('permDeleteExpense').checked = perms.delete_expense === true;
    document.getElementById('permDeliveryCash').checked = perms.delivery_cash === true;
    document.getElementById('permCloseShift').checked = perms.close_shift === true;
    document.getElementById('permPrintReceipt').checked = perms.print_receipt !== false;
    document.getElementById('permManageMenu').checked = perms.manage_menu === true;
    document.getElementById('permViewRevenue').checked = perms.view_revenue === true;
    document.getElementById('permViewExpenses').checked = perms.view_expenses === true;
    document.getElementById('permAddReservation').checked = perms.add_reservation === true;

    document.getElementById('saveEmployeeBtn').onclick = saveEmployee;
    document.getElementById('deleteEmployeeBtn').onclick = () => deleteEmployee(empId);
    openSheet('employeeOverlay');
}

async function saveEmployee() {
    if (!requireOnline()) return;
    const id = document.getElementById('editEmployeeId').value;
    const name = document.getElementById('employeeName').value.trim();
    const pin = document.getElementById('employeePin').value.trim();
    const role = document.getElementById('employeeRole').value;
    const errEl = document.getElementById('employeeError');

    const permissions = {
        dashboard: document.getElementById('permDashboard').checked,
        tables: document.getElementById('permTables').checked,
        orders: document.getElementById('permOrders').checked,
        menu: document.getElementById('permMenu').checked,
        settings: document.getElementById('permSettings').checked,
        create_orders: document.getElementById('permCreateOrders').checked,
        add_expense: document.getElementById('permAddExpense').checked,
        delete_expense: document.getElementById('permDeleteExpense').checked,
        delivery_cash: document.getElementById('permDeliveryCash').checked,
        close_shift: document.getElementById('permCloseShift').checked,
        print_receipt: document.getElementById('permPrintReceipt').checked,
        manage_menu: document.getElementById('permManageMenu').checked,
        view_revenue: document.getElementById('permViewRevenue').checked,
        view_expenses: document.getElementById('permViewExpenses').checked,
        add_reservation: document.getElementById('permAddReservation').checked
    };

    if (!name || name.length > 60 || (!id && !pin) || (pin && !/^\d{4,6}$/.test(pin))) { errEl.textContent = t('error_general'); return; }
    if (!supabaseClient) { errEl.textContent = t('error_connection'); return; }

    try {
        const { error } = await supabaseClient.rpc('upsert_employee', { p_id: id || null, p_name: name, p_pin: pin || null, p_role: role, p_perms: permissions });
        if (error) throw error;
        showToast(t(id ? 'employee_updated' : 'employee_added'), 'success');
        closeSheet('employeeOverlay');
        await loadEmployees();
        renderSettings();
    } catch (e) {
        errEl.textContent = String(e && e.message || '').includes('staff_limit') ? PLAN_MSG.staff : t('error_general');
    }
}

async function deleteEmployee(empId) {
    if (!requireOnline()) return;
    if (!confirm(t('delete') + '؟')) return;
    if (!supabaseClient) return;
    try {
        await supabaseClient.from('employees').delete().eq('id', empId);
        showToast(t('employee_deleted'), 'success');
        closeSheet('employeeOverlay');
        await loadEmployees();
        renderSettings();
    } catch (e) {
        showToast(t('error_general'), 'error');
    }
}

// ============================================================
// SETTINGS
// ============================================================
function renderSettings() {
    const el = document.getElementById('settingsContent');
    const currentTheme = localStorage.getItem('platepro_theme') || 'dark';
    const isDark = currentTheme === 'dark';

    const open = rsvSetOpenState();
    const grp = (key, icon, title, extra, body) => `
        <details class="set-group" data-key="${key}" ${open[key] ? 'open' : ''}>
            <summary><i class="fa-solid ${icon} set-ic"></i><span class="set-title">${title}</span>${extra}<i class="fa-solid fa-chevron-down set-chev"></i></summary>
            <div class="set-body">${body}</div>
        </details>`;
    const count = n => `<span class="set-count">${n}</span>`;

    el.innerHTML =
        grp('appearance', 'fa-palette', t('set_g_appearance'), '', `
            <div class="section-title" data-i18n="appearance">المظهر</div>
            <div class="theme-toggle">
                <div class="toggle-icons">
                    <i class="fa-solid fa-moon icon-moon"></i>
                    <i class="fa-solid fa-sun icon-sun"></i>
                </div>
                <div class="toggle-switch ${!isDark ? 'active' : ''}" id="themeToggle" onclick="toggleTheme()">
                    <div class="toggle-slider"></div>
                </div>
                <span class="toggle-label" id="themeToggleLabel">${isDark ? t('dark') : t('light')}</span>
            </div>
            <div class="section-title" data-i18n="logo">الشعار</div>
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                ${businessLogo ? `<img src="${safeImg(businessLogo)}" class="logo-img logo-thumb" alt="Logo">` : '<span style="color:var(--text-muted);">' + t('no_logo') + '</span>'}
                <button class="btn btn-primary btn-sm" onclick="openLogoSettings()"><i class="fa-solid fa-pen"></i> ${t('edit_logo')}</button>
            </div>`) +
        grp('fees', 'fa-percent', t('fees'), `<span class="set-count mono">${serviceFeePercent}% · ${vatPercent}%</span>`, `
            <div class="list-row"><div class="row-title" data-i18n="service_fee_label">رسوم الخدمة</div><div class="row-value mono">${serviceFeePercent}%</div></div>
            <div class="list-row"><div class="row-title" data-i18n="vat_label">ضريبة القيمة المضافة (VAT)</div><div class="row-value mono">${vatPercent}%</div></div>
            <button class="btn btn-primary btn-sm btn-block" onclick="openFeesSettings()"><i class="fa-solid fa-pen"></i> ${t('edit_fees')}</button>`) +
        grp('ordertypes', 'fa-bag-shopping', t('ot_title'), '', otSettingsHtml()) +
        grp('categories', 'fa-tags', t('menu_categories'), count(menuCategories.length), `
            <button class="btn btn-primary btn-sm" onclick="openCategorySheet()"><i class="fa-solid fa-plus"></i> ${t('add')}</button>
            <div class="panel" id="settingsCategoriesList"></div>`) +
        grp('tables', 'fa-chair', t('manage_tables'), count(tables.length), `
            <button class="btn btn-primary btn-sm" onclick="openTableManagementSheet()"><i class="fa-solid fa-plus"></i> ${t('add_table')}</button>
            <div class="panel" id="settingsTablesList"></div>`) +
        grp('reservations', 'fa-calendar-check', t('rsv_title'), '<span class="badge badge-inactive" id="rsvGroupBadge" hidden></span>', `
            <div class="panel" id="rsvSettingsSummary"></div>`) +
        grp('payments', 'fa-credit-card', t('payment_methods'), count(paymentMethods.length), `
            <button class="btn btn-primary btn-sm" onclick="openPaymentMethodSheet()"><i class="fa-solid fa-plus"></i> ${t('add')}</button>
            <div class="panel" id="settingsPaymentMethods"></div>`) +
        grp('employees', 'fa-users', t('employees'), count(employees.length), `
            <button class="btn btn-primary btn-sm" onclick="openEmployeeSheet()"><i class="fa-solid fa-plus"></i> ${t('add')}</button>
            <div class="panel" id="settingsEmployees"></div>`) +
        `<button class="btn btn-ghost btn-block" style="margin-top:16px;" onclick="switchBusiness()"><i class="fa-solid fa-right-left"></i> ${t('switch_business')}</button>`;

    renderSettingsTables();
    renderSettingsPaymentMethods();
    renderSettingsEmployees();
    renderMenuCategoriesList();
    renderRsvSettingsSummary();
    renderOtLists();
}

function renderSettingsTables() {
    const el = document.getElementById('settingsTablesList');
    if (tables.length === 0) {
        el.innerHTML = `<div class="empty" style="padding:12px;">${t('no_tables')}</div>`;
        return;
    }
    el.innerHTML = tables.map(table =>
        `<div class="list-row">
                            <div>
                                <div class="row-title">${t('table')} #${table.number}</div>
                                <div class="row-sub">${table.capacity || 4} ${t('persons')} · ${t(table.status)}</div>
                            </div>
                            <div class="row-actions">
                                <button class="btn btn-ghost btn-xs" onclick="editTable('${safeId(table.id)}')"><i class="fa-solid fa-pen"></i></button>
                                <button class="btn btn-danger btn-xs" onclick="deleteTable('${safeId(table.id)}')"><i class="fa-solid fa-trash"></i></button>
                            </div>
                        </div>`
    ).join('');
}

function renderSettingsPaymentMethods() {
    const el = document.getElementById('settingsPaymentMethods');
    if (paymentMethods.length === 0) {
        el.innerHTML = `<div class="empty" style="padding:12px;">${t('no_items')}</div>`;
        return;
    }
    el.innerHTML = paymentMethods.slice(0, 3).map(pm =>
        `<div class="list-row"><div><div class="row-title"><i class="fa-solid ${safeIcon(pm.icon)}"></i> ${escapeHtml(pm.name)}</div></div></div>`
    ).join('');
}

function renderSettingsEmployees() {
    const el = document.getElementById('settingsEmployees');
    if (employees.length === 0) {
        el.innerHTML = `<div class="empty" style="padding:12px;">${t('no_employees')}</div>`;
        return;
    }
    el.innerHTML = employees.map(emp => {
        const roleMap = { 'waiter': t('waiter'), 'chef': t('chef'), 'cashier': t('cashier'), 'admin': t('admin') };
        const statusBadge = emp.is_active !== false ?
            `<span class="badge badge-success">${t('active')}</span>` :
            `<span class="badge badge-inactive">${t('inactive')}</span>`;
        return `<div class="list-row">
                            <div>
                                <div class="row-title">${escapeHtml(emp.name)}</div>
                                <div class="row-sub">${escapeHtml(roleMap[emp.role] || emp.role)}</div>
                            </div>
                            <div class="row-actions">
                                ${statusBadge}
                                <button class="btn btn-ghost btn-xs" onclick="editEmployee('${safeId(emp.id)}')"><i class="fa-solid fa-pen"></i></button>
                                <button class="btn btn-danger btn-xs" onclick="deleteEmployee('${safeId(emp.id)}')"><i class="fa-solid fa-trash"></i></button>
                            </div>
                        </div>`;
    }).join('');
}

// ============================================================
// SHIFT HISTORY (في الإعدادات)
// ============================================================
function renderShiftHistory() {
    if (!hasPermission('view_revenue')) { const box = document.getElementById('settingsShiftHistory'); if (box) box.innerHTML = ''; return; }
    const el = document.getElementById('settingsShiftHistory');
    if (!el) return;

    if (!supabaseClient || !business) {
        el.innerHTML = `<div class="empty" style="padding:12px;">${t('loading')}</div>`;
        return;
    }

    try {
        supabaseClient
            .from('shifts')
            .select('*')
            .eq('business_id', business.id)
            .eq('status', 'closed')
            .order('closed_at', { ascending: false })
            .limit(5)
            .then(({ data: shifts, error }) => {
                if (error) {
                    console.error('Error fetching shift history:', error);
                    el.innerHTML = `<div class="empty" style="padding:12px;">حدث خطأ في تحميل سجل الشيفتات</div>`;
                    return;
                }

                if (!shifts || shifts.length === 0) {
                    el.innerHTML = `<div class="empty" style="padding:12px;">${t('no_shift_history')}</div>`;
                    return;
                }

                el.innerHTML = shifts.map(shift => `
                    <div class="list-row">
                        <div>
                            <div class="row-title">${new Date(shift.closed_at).toLocaleDateString('ar-EG')}</div>
                            <div class="row-sub">${new Date(shift.closed_at).toLocaleTimeString('ar-EG')} · ${escapeHtml(shift.closed_by || 'نظام')}</div>
                        </div>
                        <div>
                            <div class="row-sub" style="color:var(--success);">${money(shift.total_revenue || 0)}</div>
                            <div class="row-sub" style="color:var(--primary-dark);">${money(shift.total_profit || 0)}</div>
                        </div>
                    </div>
                `).join('');
            });
    } catch (e) {
        console.error('Error in renderShiftHistory:', e);
        el.innerHTML = `<div class="empty" style="padding:12px;">حدث خطأ في تحميل السجل</div>`;
    }
}

// ============================================================
// TABLE MANAGEMENT
// ============================================================
function openTableManagementSheet() {
    document.getElementById('editTableId').value = '';
    document.getElementById('editTableNumber').value = tables.length + 1;
    document.getElementById('editTableCapacity').value = 4;
    document.getElementById('editTableStatus').value = 'available';
    document.getElementById('tableManagementTitle').textContent = t('add_table');
    rsvTableSheetInit(null);
    document.getElementById('deleteTableBtn').style.display = 'none';
    document.getElementById('tableManagementError').textContent = '';
    openSheet('tableManagementOverlay');
}

function editTable(tableId) {
    const table = tables.find(t => t.id === tableId);
    if (!table) return;
    document.getElementById('editTableId').value = table.id;
    document.getElementById('editTableNumber').value = table.number;
    document.getElementById('editTableCapacity').value = table.capacity || 4;
    document.getElementById('editTableStatus').value = table.status || 'available';
    document.getElementById('tableManagementTitle').textContent = t('edit_table');
    rsvTableSheetInit(table);
    document.getElementById('deleteTableBtn').style.display = 'flex';
    document.getElementById('tableManagementError').textContent = '';
    openSheet('tableManagementOverlay');
}

async function saveTableManagement() {
    if (!requireOnline()) return;
    const id = document.getElementById('editTableId').value;
    const number = parseInt(document.getElementById('editTableNumber').value);
    const capacity = parseInt(document.getElementById('editTableCapacity').value);
    const status = document.getElementById('editTableStatus').value;
    const errEl = document.getElementById('tableManagementError');

    if (!number || number < 1) { errEl.textContent = t('error_general'); return; }
    if (!supabaseClient) { errEl.textContent = t('error_connection'); return; }

    try {
        const data = {
            number, capacity, status,
            area: (document.getElementById('editTableArea').value || '').trim().slice(0, 40) || null,
            bookable: document.getElementById('editTableBookable').checked
        };
        let savedId = id;
        if (id) {
            const r = await supabaseClient.from('tables').update(data).eq('id', id);
            if (r.error) throw r.error;
            showToast(t('table_updated'), 'success');
        } else {
            data.business_id = business.id;
            const r = await supabaseClient.from('tables').insert(data).select();
            if (r.error) throw r.error;
            savedId = r.data && r.data[0] && r.data[0].id;
            showToast(t('table_added'), 'success');
        }
        await rsvSaveTablePhoto(savedId);
        closeSheet('tableManagementOverlay');
        await loadTables();
        renderTables();
        renderSettings();
        renderDashboard();
    } catch (e) {
        errEl.textContent = t('error_general');
    }
}

async function deleteTableFromSheet() {
    const id = document.getElementById('editTableId').value;
    if (!id) return;
    closeSheet('tableManagementOverlay');
    await deleteTable(id);
}

async function deleteTable(tableId) {
    if (!requireOnline()) return;
    if (!confirm(t('delete_table_confirm'))) return;
    if (!supabaseClient) return;
    try {
        await supabaseClient.from('tables').delete().eq('id', tableId);
        showToast(t('table_deleted'), 'success');
        await loadTables();
        renderTables();
        renderSettings();
        renderDashboard();
    } catch (e) {
        showToast(t('error_general'), 'error');
    }
}

// ============================================================
// SWITCH BUSINESS
// ============================================================
function switchBusiness() {
    if (OfflineSync.status().pending && !confirm('فيه عمليات لسه ماتزامنتش وهتضيع لو غيّرت النشاط. تكمل؟')) return;
    OfflineSync.clearAll();
    stopRealtimeSync();
    supabaseClient = window.makeClient(null); window.supabaseClient = supabaseClient;
    localStorage.removeItem('platepro_business_code');
    localStorage.removeItem('platepro_logo');
    localStorage.removeItem('platepro_brand'); brandSaved = null; businessLogo = null; Brand.clear();
    business = null;
    deviceRecord = null;
    currentUser = null;
    document.getElementById('setupBusinessCode').value = '';
    showScreen('setupScreen');
}

// ============================================================
// BIND EVENTS
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('setupContinueBtn').addEventListener('click', handleSetupContinue);
    document.getElementById('activateBtn').addEventListener('click', handleActivateDevice);
    document.getElementById('backToSetupBtn').addEventListener('click', function() { showScreen('setupScreen'); });

    document.getElementById('lockOwnerBtn').addEventListener('click', function() { selectLockRole('owner'); });
    document.getElementById('lockEmployeeBtn').addEventListener('click', function() { selectLockRole('employee'); });
    document.getElementById('unlockOwnerBtn').addEventListener('click', handleUnlock);
    document.getElementById('unlockEmpBtn').addEventListener('click', handleEmployeeUnlock);
    document.getElementById('resetLockBtn').addEventListener('click', resetLockRole);
    document.getElementById('resetLockEmpBtn').addEventListener('click', resetLockRole);
    document.getElementById('lockAppBtn').addEventListener('click', lockApp);

    loadTheme();
    loadFeesSettings();
    loadLogo();
    initCustomerPage();
    tryAutoResume();
});

async function tryAutoResume() {
    if (new URLSearchParams(window.location.search).get('customer') === 'true') return;
    const code = localStorage.getItem('platepro_business_code');
    if (!code || !supabaseClient) return;
    try {
        const r = await rpc('device_status', { p_code: code, p_device: getDeviceId() });
        if (!r || !r.business || !r.device) return;
        business = r.business; deviceRecord = r.device;
        loadFeesSettings(); brandPullRemote(business.code);
        proceedToLock();
    } catch (e) { localStorage.removeItem('platepro_business_code'); }
}

// ============================================================
// OFFLINE WIRING
// ============================================================
function requireOnline() {
    if (OfflineSync.isOffline()) { showToast('العملية دي محتاجة اتصال بالإنترنت', 'error'); return false; }
    return true;
}
async function refreshAfterSync() {
    if (!currentUser) return;
    try { await loadActiveOrders(); await loadTables(); renderTables(); renderKitchenOrders(); renderDashboard(); } catch (e) {}
}
OfflineSync.onSynced(refreshAfterSync);
let _reauthing = false;
async function reauthForSync() {
    if (_reauthing || !currentUser) return;
    _reauthing = true;
    try {
        const pl = window._pendingLogin;
        if (pl) {                                    // دخلنا أوفلاين — نكمّل بنفس الـ PIN من الذاكرة
            const r = await rpc('app_login', { p_code: business.code, p_device: getDeviceId(), p_pin: pl.pin, p_name: pl.name });
            if (r && r.token) { supabaseClient = window.makeClient(r.token); window.supabaseClient = supabaseClient; window._pendingLogin = null; currentUser.offline = false; registerPush(); return; }
        }
        showToast('سجّل دخول بالـ PIN لإكمال مزامنة العمليات', 'info');
        lockApp();
    } catch (e) { /* الشبكة لسه مش مستقرة — نحاول تاني */ }
    finally { _reauthing = false; }
}
OfflineSync.onChange(s => { if (s.authStale && s.online && s.pending) reauthForSync(); });
window.addEventListener('nizam-need-login', () => { showToast('سجّل دخول بالـ PIN لإكمال مزامنة العمليات', 'info'); lockApp(); });

// ============================================================
// NOTIFICATIONS — طلب جديد للمطبخ / طلب جاهز للويتر
// ============================================================
const NOTIFY_NEW_ORDER_ROLES = ['chef'];       // مين يستلم إشعار "طلب جديد"
const NOTIFY_READY_ROLES = ['waiter'];         // مين يستلم إشعار "طلب جاهز"
const _rung = new Set();
function ringOnce(kind, o) {
    if (!currentUser || !o || !o.id) return;
    const key = kind + ':' + o.id + (o.addition ? ':add:' + Math.floor(Date.now() / 30000) : '');
    if (_rung.has(key)) return;                                   // الصفحة والـ push ممكن يبلّغوا عن نفس الطلب
    const role = currentUser.role;
    if (kind === 'new_order' && !NOTIFY_NEW_ORDER_ROLES.includes(role)) return;
    if (kind === 'order_ready' && !(NOTIFY_READY_ROLES.includes(role) && (!o.waiter_id || o.waiter_id === currentUser.id))) return;
    _rung.add(key);
    const ext = !!o.order_type && o.order_type !== 'dine_in';
    const n = o.table_no ?? getTableLabel(o.table_id);
    const where = ext ? (o.order_no ? orderLabel(o) : String(o.table_no || otName(o.order_type))) : 'طاولة ' + n;
    if (kind === 'new_order') showRingNotification(o.addition ? 'إضافة على طلب!' : 'طلب جديد!', where + (o.addition ? ' — أصناف جديدة' : ' — جاهز للتحضير'), 'new_order');
    else showRingNotification('طلب جاهز للتسليم!', ext ? 'الطلب جاهز: ' + where : 'سلّم الطلب على طاولة ' + n, 'order_ready');
}

// قائمة "جاهز للتسليم" أعلى صفحة الطاولات: رقم الطاولة + تفاصيل الطلب
const _readyItems = {};
async function renderReadyStrip() {
    const grid = document.getElementById('tablesGrid');
    if (!grid) return;
    let strip = document.getElementById('readyStrip');
    if (!strip) { strip = document.createElement('div'); strip.id = 'readyStrip'; grid.parentNode.insertBefore(strip, grid); }
    const ready = Object.values(orders).filter(o => o.status === 'ready');
    if (!ready.length) { strip.innerHTML = ''; return; }
    const need = ready.map(o => o.id).filter(id => !_readyItems[id]);
    if (need.length) {
        try {
            const { data, error } = await supabaseClient.from('order_items').select('order_id, quantity, notes, menu_items(name)').in('order_id', need);
            if (!error) {
                need.forEach(id => { _readyItems[id] = []; });
                (data || []).forEach(r => { (_readyItems[r.order_id] = _readyItems[r.order_id] || []).push(r); });
            }
        } catch (e) {}
    }
    strip.innerHTML = '<div class="section-title">جاهز للتسليم</div>' + ready.map(o => {
        const items = (_readyItems[o.id] || []).map(i => Number(i.quantity) + '× ' + escapeHtml(i.menu_items?.name || '') + (i.notes ? ' (' + escapeHtml(i.notes) + ')' : '')).join('، ');
        return '<div class="ready-card" onclick="' + (isExt(o) ? 'openExtOrderSheet(\'' + safeId(o.id) + '\')' : 'openTableSheet(\'' + safeId(o.table_id) + '\')') + '"><div class="ready-card-title">' + escapeHtml(orderLabel(o)) + '</div><div class="ready-card-items">' + (items || '—') + '</div></div>';
    }).join('');
}

// ---------- Web Push (بتوصل والتطبيق في الخلفية) ----------
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && planHas('push');
function b64uToU8(s) { const b = (s + '='.repeat((4 - s.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/'); return Uint8Array.from(atob(b), c => c.charCodeAt(0)); }
// مفتاح VAPID العام بيتسحب تلقائي من السيرفر (والسيرفر بيولّده أول مرة لوحده)
async function ensureVapidKey() {
    if (window.VAPID_PUBLIC_KEY) return true;
    try {
        const r = await fetch(SUPABASE_URL + '/functions/v1/vapid-key', { headers: { apikey: SUPABASE_ANON_KEY } });
        const j = await r.json();
        if (j && j.publicKey) window.VAPID_PUBLIC_KEY = j.publicKey;
    } catch (e) { console.warn('vapid key fetch failed:', e && e.message); }
    return !!window.VAPID_PUBLIC_KEY;
}
async function registerPush() {
    if (!pushSupported() || Notification.permission !== 'granted' || !currentUser || currentUser.offline) return;
    try {
        if (!(await ensureVapidKey())) return;
        const reg = await navigator.serviceWorker.ready;
        const subscribe = () => reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToU8(window.VAPID_PUBLIC_KEY) });
        let sub = await reg.pushManager.getSubscription();
        if (!sub) sub = await subscribe();
        try { await rpc('register_push', { p_sub: sub.toJSON() }); }
        catch (e) { await sub.unsubscribe(); sub = await subscribe(); await rpc('register_push', { p_sub: sub.toJSON() }); }   // اشتراك قديم بمفتاح مختلف
    } catch (e) { console.warn('push register failed:', e && e.message); }
}
function showPushPrompt() {
    if (!pushSupported() || Notification.permission !== 'default' || document.getElementById('pushPrompt')) return;
    const host = document.getElementById('mainApp'); if (!host) return;
    const bar = document.createElement('div'); bar.id = 'pushPrompt'; bar.className = 'push-prompt';
    const txt = document.createElement('span'); txt.textContent = 'فعّل الإشعارات عشان توصلك الطلبات حتى لو التطبيق في الخلفية';
    const ok = document.createElement('button'); ok.textContent = 'تفعيل';
    ok.onclick = async () => { const p = await Notification.requestPermission(); bar.remove(); if (p === 'granted') registerPush(); };
    const no = document.createElement('button'); no.textContent = 'لاحقاً'; no.onclick = () => bar.remove();
    bar.append(txt, ok, no);
    host.insertBefore(bar, host.querySelector('.app-header') || host.firstChild);
}

// ---------- فتح الصفحة الصح لما يضغط على الإشعار ----------
async function applyNav(d) {
    if (!d || !currentUser) return;
    if (d.type === 'new_order') { if (currentUser.role === 'chef' || hasPermission('orders')) navigateTo('view-kitchen'); }
    else if (d.type === 'order_ready' && hasPermission('tables')) {
        navigateTo('view-tables');
        await refreshAfterSync();
        const eo = d.order_id && orders[d.order_id];
        if (eo && isExt(eo)) openExtOrderSheet(eo.id);
        else if (d.table_id && safeId(d.table_id)) openTableSheet(d.table_id);
    }
}
function handleNav(d) { if (!d) return; if (currentUser) applyNav(d); else sessionStorage.setItem('nizam_nav', JSON.stringify(d)); }
function applyPendingNav() {
    const s = sessionStorage.getItem('nizam_nav'); if (!s) return;
    sessionStorage.removeItem('nizam_nav');
    try { applyNav(JSON.parse(s)); } catch (e) {}
}
(function () {
    const q = new URLSearchParams(location.search);
    if (q.get('open')) {                                           // التطبيق اتفتح من إشعار وهو مقفول
        sessionStorage.setItem('nizam_nav', JSON.stringify({ type: q.get('open'), table_id: q.get('t') || null, order_id: q.get('o') || null }));
        history.replaceState(null, '', location.pathname);
    }
    if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {
        const m = e.data || {};
        if (m.type === 'nizam-push') {
            const d = m.data || {};
            ringOnce(d.type, { id: d.order_id, table_id: d.table_id, table_no: d.table, waiter_id: d.waiter_id, addition: !!d.addition, order_type: d.order_type });
            refreshAfterSync();
        } else if (m.type === 'nizam-open') handleNav(m.data);
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && currentUser) refreshAfterSync(); });
})();


// ============================================================
// PLAN — الباقة والصلاحيات المفتوحة (السيرفر هو اللي بيفرضها، هنا بس بنخفي ونوضّح)
// ============================================================
let currentPlan = null;   // { plan, features, max_devices, max_staff, expires_at } أو null = من غير قيود
const PLAN_MSG = {
    qr: 'الطلب بالـ QR مش متاح في باقتك الحالية — تواصل مع الإدارة للترقية',
    devices: 'وصلت للحد الأقصى للأجهزة في باقتك — تواصل مع الإدارة للترقية',
    staff: 'وصلت للحد الأقصى للموظفين في باقتك — تواصل مع الإدارة للترقية',
    customer: 'الطلب من الموبايل غير متاح حالياً، من فضلك اطلب من الويتر'
};
function planHas(feature) {
    return !currentPlan || !currentPlan.features || currentPlan.features[feature] !== false;
}
async function loadPlan(offline) {
    const key = 'nizam_plan_' + (business && business.id);
    if (!offline) {
        try {
            const p = await rpc('my_plan');
            if (p && p.plan) { currentPlan = p; try { localStorage.setItem(key, JSON.stringify(p)); } catch (_) {} return; }
        } catch (e) { console.warn('my_plan unavailable:', e && e.message); }
    }
    try { currentPlan = JSON.parse(localStorage.getItem(key) || 'null'); } catch (_) { currentPlan = null; }
}
function renderPlanBanner() {
    const old = document.getElementById('planBanner'); if (old) old.remove();
    if (!currentPlan || !currentPlan.expires_at || !currentUser || currentUser.type !== 'owner') return;
    const d = Math.ceil((new Date(currentPlan.expires_at) - Date.now()) / 864e5);
    let msg = '';
    if (d < 0) msg = 'الاشتراك انتهى — تواصل مع الإدارة للتجديد';
    else if (currentPlan.plan === 'trial') msg = 'تجربة مجانية: باقي ' + d + ' يوم';
    else if (d <= 7) msg = 'اشتراكك ينتهي خلال ' + d + ' يوم — جدّد لتفادي توقف الأجهزة';
    if (!msg) return;
    const host = document.getElementById('mainApp'); if (!host) return;
    const bar = document.createElement('div'); bar.id = 'planBanner';
    bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#7A6330;color:#fff;font-size:13px;font-weight:700;';
    const txt = document.createElement('span'); txt.textContent = msg;
    const x = document.createElement('button'); x.textContent = 'تمام';
    x.style.cssText = 'background:rgba(255,255,255,.2);color:#fff;border:none;border-radius:8px;padding:5px 12px;cursor:pointer;font-family:inherit;';
    x.onclick = () => bar.remove();
    bar.append(txt, x);
    host.insertBefore(bar, host.querySelector('.app-header') || host.firstChild);
}


// ============================================================
// CUSTOMER — "أضف لطلبك": العميل يكمّل على نفس طلبه بعد ما يخلّص أكله
// ============================================================
let customerOpenOrder = null;   // { id, table_id } لو عنده طلب مفتوح
const custKey = () => 'nizam_cust_order_' + (customerBusinessId || '');
function saveCustomerOrder(id, tableId) { try { localStorage.setItem(custKey(), JSON.stringify({ id, tableId })); } catch (_) {} }
function clearCustomerOrder() {
    customerOpenOrder = null;
    try { localStorage.removeItem(custKey()); } catch (_) {}
    const b = document.getElementById('customerOrderBanner'); if (b) b.remove();
    if (typeof renderCustomerTypes === 'function') renderCustomerTypes();
    const sel = document.getElementById('customerTableSelect'); if (sel) { sel.disabled = false; if (sel.parentNode) sel.parentNode.style.display = ''; }
}
async function refreshCustomerOrder() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(custKey()) || 'null'); } catch (_) {}
    if (!saved || !safeId(saved.id)) { clearCustomerOrder(); return; }
    let st;
    try { st = await rpc('customer_order_status', { p_biz: customerBusinessId, p_order: saved.id }); }
    catch (e) { return; }                                          // مفيش نت/الدالة مش موجودة: نسيب الوضع زي ما هو
    if (!st || !st.can_add) { clearCustomerOrder(); return; }      // الطلب اتدفع أو اتقفل: العميل يبدأ طلب جديد
    const stExt = !!st.order_type && st.order_type !== 'dine_in';
    customerOpenOrder = { id: saved.id, table_id: st.table_id, ext: stExt };
    const tb = document.getElementById('customerTypeBox'); if (tb) tb.style.display = 'none';
    const xf = document.getElementById('customerExtFields'); if (xf) xf.style.display = 'none';

    const sel = document.getElementById('customerTableSelect');    // الطاولة ثابتة على طلبه
    sel.innerHTML = '';
    if (stExt) { sel.parentNode.style.display = 'none'; }
    else {
        const opt = document.createElement('option');
        opt.value = safeId(st.table_id); opt.textContent = 'طاولة ' + Number(st.table);
        sel.appendChild(opt); sel.value = opt.value; sel.disabled = true;
    }

    let bar = document.getElementById('customerOrderBanner');
    if (!bar) {
        bar = document.createElement('div'); bar.id = 'customerOrderBanner';
        bar.style.cssText = 'background:var(--bg-input);border:2px solid var(--border);border-radius:var(--radius-sm);padding:12px 14px;margin-bottom:12px;font-size:14px;line-height:1.7;';
        const anchor = sel.parentNode; anchor.parentNode.insertBefore(bar, anchor);
    }
    const label = { pending: 'تم استلام طلبك', preparing: 'طلبك قيد التحضير', ready: 'طلبك جاهز' }[st.status] || '';
    bar.textContent = '';
    const h = document.createElement('div'); h.style.fontWeight = '800'; h.textContent = (stExt && st.dispatched ? t('ot_c_on_way') : label) + ' — ' + (stExt ? otName(st.order_type) + ' #' + Number(st.order_no || 0) : 'طاولة ' + Number(st.table));
    const list = document.createElement('div'); list.style.cssText = 'color:var(--text-secondary);';
    list.textContent = (st.items || []).map(i => Number(i.quantity) + ' × ' + String(i.name || '')).join('، ');
    const hint = document.createElement('div'); hint.style.cssText = 'margin-top:6px;font-weight:700;';
    hint.textContent = 'محتاج حاجة تانية؟ اختار أصناف وأضفها لنفس طلبك.';
    bar.append(h, list, hint);

    if (!window._custPoll) window._custPoll = setInterval(() => { if (!document.hidden && customerOpenOrder) refreshCustomerOrder(); }, 20000);
}


// ============================================================
// إضافة أصناف على طلب مفتوح (للعاملين اللي عندهم صلاحية create_orders)
// ============================================================
function openAddItemsSheet(orderId, tableId) {
    if (!hasPermission('create_orders')) { showToast(t('error_permission'), 'error'); return; }
    const table = tables.find(x => x.id === tableId);
    const _eo = tableId ? null : orders[orderId];
    document.getElementById('tableSheetTitle').textContent = 'إضافة أصناف — ' + (_eo ? orderLabel(_eo) : t('table') + ' ' + (table ? Number(table.number) : ''));
    const body = document.getElementById('tableSheetBody');
    body.innerHTML = `<div class="section-title">${t('menu')}</div>
                        <div class="menu-quick-add" id="menuItemsForTable">
                            ${menuItems.length === 0 ? '<div class="empty" style="padding:10px;">' + t('no_items') + '</div>' : ''}
                        </div>
                        <div id="tableOrderItems"></div>
                        <div style="display:flex;gap:8px;margin-top:12px;">
                            <button class="btn btn-primary" style="flex:1;" onclick="submitAddItems('${safeId(orderId)}')"><i class="fa-solid fa-check"></i> تأكيد الإضافة</button>
                            <button class="btn btn-ghost" style="flex:1;" onclick="_orderItems = []; ${tableId ? `openTableSheet('${safeId(tableId)}')` : `openExtOrderSheet('${safeId(orderId)}')`}">${t('back')}</button>
                        </div>
                        <div class="error-text" id="tableSheetError"></div>`;
    const box = document.getElementById('menuItemsForTable');
    menuItems.forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline btn-sm';
        btn.textContent = item.name + ' ' + money(item.price);
        if (item.is_available === false) { btn.disabled = true; btn.style.opacity = '0.5'; btn.textContent += ' — غير متوفر'; }
        btn.onclick = () => addItemToOrder(item);
        box.appendChild(btn);
    });
    _orderItems = [];
    renderTableOrderItems();
}

async function submitAddItems(orderId) {
    const errEl = document.getElementById('tableSheetError');
    if (_orderItems.length === 0) { errEl.textContent = t('error_no_items'); return; }
    if (!navigator.onLine) { errEl.textContent = 'إضافة أصناف لطلب موجود محتاجة اتصال بالإنترنت'; return; }
    try {
        await rpc('staff_add_items', {
            p_order: orderId,
            p_items: _orderItems.map(i => ({ id: i.menu_item_id, quantity: i.quantity, note: sanitizeNote(i.note) }))
        });
        orderStatus[orderId] = 'pending';
        _orderItems = [];
        closeSheet('tableOverlay');
        showToast('تمت إضافة الأصناف للطلب', 'success');
        await loadActiveOrders();
        renderTables(); renderKitchenOrders(); renderDashboard();
    } catch (e) {
        const m = String(e && e.message || '');
        errEl.textContent = m.includes('order_closed') ? 'الطلب اتدفع أو اتلغى — افتح طلب جديد'
            : (m.includes('forbidden') ? t('error_permission') : t('error_general'));
    }
}

// ============================================================
// RESERVATIONS — الحجوزات / Reservations
// كل التعامل مع السيرفر عن طريق دوال rsv_* (بتتحقق من جلسة الموظف والصلاحية في قاعدة البيانات)
// ============================================================
Object.assign(translations.ar, {
    rsv_title: 'الحجوزات', rsv_tab_pending: 'بانتظار التأكيد', rsv_tab_upcoming: 'القادمة', rsv_tab_today: 'النهاردة', rsv_tab_history: 'السجل',
    rsv_empty: 'مفيش حجوزات هنا',
    rsv_st_pending: 'قيد التأكيد', rsv_st_confirmed: 'مؤكد', rsv_st_seated: 'حضر', rsv_st_cancelled: 'ملغي', rsv_st_no_show: 'لم يحضر', rsv_st_expired: 'انتهت المهلة',
    rsv_a_confirm: 'تأكيد الحجز', rsv_a_cancel: 'إلغاء', rsv_a_cancel_res: 'إلغاء الحجز', rsv_a_arrived: 'العميل حضر', rsv_a_noshow: 'العميل مجاش', rsv_a_open_table: 'فتح الطاولة',
    rsv_guests: '{n} أفراد', rsv_table_n: 'ترابيزة {n}', rsv_last_action: 'آخر إجراء: {n}', rsv_manual_tag: 'يدوي',
    rsv_t_confirmed: 'تم تأكيد الحجز', rsv_t_arrived: 'تم تسجيل الحضور', rsv_t_noshow: 'تم إلغاء الحجز (العميل مجاش)', rsv_t_cancelled: 'تم إلغاء الحجز',
    rsv_t_new: 'حجز جديد بانتظار التأكيد: {n}', rsv_c_noshow: 'تأكيد: العميل مجاش وهيتلغي الحجز؟', rsv_c_cancel: 'تأكيد إلغاء الحجز؟',
    rsv_bar_pending: '{n} بانتظار التأكيد', rsv_bar_up: '{n} مؤكد قادم', rsv_manual_btn: 'حجز يدوي', rsv_pop_title: 'حجز — ترابيزة {n}',
    rsv_e_bad_state: 'حالة الحجز اتغيّرت — اتحدّثت القائمة', rsv_e_conflict: 'الترابيزة اتحجزت لحد تاني في الوقت ده', rsv_e_forbidden: 'ملكش صلاحية للإجراء ده',
    rsv_e_bad_hours: 'مواعيد العمل غير صحيحة', rsv_e_bad_zones: 'المناطق (Zones) غير صحيحة', rsv_e_bad_contact: 'بيانات التواصل غير صحيحة', rsv_e_bad_input: 'بيانات غير صحيحة',
    rsv_e_bad_name: 'اكتب اسم صحيح (حرفين على الأقل بدون رموز)', rsv_e_bad_phone: 'رقم الموبايل غير صحيح', rsv_e_bad_party: 'عدد الأفراد غير صحيح',
    rsv_e_bad_date: 'الوقت ده غير مسموح', rsv_e_bad_table: 'الترابيزة غير موجودة', rsv_e_unavailable: 'مفيش ترابيزة فاضية في الوقت ده', rsv_e_bad_notes: 'الملاحظات فيها رموز غير مسموحة',
    rsv_s_online: 'الحجز الأونلاين', rsv_s_on: 'مفعّل', rsv_s_off: 'متوقف', rsv_s_link: 'لينك صفحة الحجز', rsv_s_copy: 'نسخ اللينك', rsv_s_print: 'طباعة / حفظ PDF',
    rsv_s_open: 'إعدادات الحجز (المواعيد، المدة، المناطق، التواصل)', rsv_s_noplan: 'الحجز الأونلاين غير متاح في باقتك — تواصل مع الإدارة للترقية',
    rsv_s_loading: 'جاري التحميل…', rsv_s_fail: 'تعذّر تحميل إعدادات الحجز (تأكد من الاتصال)', rsv_copied: 'تم نسخ اللينك', rsv_qr_fail: 'تعذّر تحميل الـ QR',
    rsv_poster: 'امسح الكود واحجز ترابيزتك',
    rsv_set_title: 'إعدادات الحجز', rsv_enable: 'تفعيل الحجز الأونلاين', rsv_hours: 'مواعيد العمل',
    rsv_d0: 'الأحد', rsv_d1: 'الإثنين', rsv_d2: 'الثلاثاء', rsv_d3: 'الأربعاء', rsv_d4: 'الخميس', rsv_d5: 'الجمعة', rsv_d6: 'السبت',
    rsv_hours_hint: 'لو وقت الإقفال أصغر من الفتح (مثلاً 18:00 → 02:00) يعني بعد منتصف الليل.',
    rsv_sec_booking: 'الحجز', rsv_duration: 'مدة الحجز', rsv_dur_custom: 'مدة مخصصة…', rsv_dur_custom_ph: 'بالدقايق',
    rsv_step: 'الفاصل بين المواعيد المعروضة', rsv_every_min: 'كل {n} دقيقة', rsv_every_hour: 'كل ساعة',
    rsv_notice: 'أقل وقت قبل الحجز', rsv_days_ahead: 'أقصى مدة حجز مقدّم (بالأيام)',
    rsv_hold: 'مهلة تأكيد الحجز (بعدها الحجز بيتلغي تلقائي لو ماتأكدش)', rsv_remind: 'إظهار علامة الحجز على الترابيزة قبل الميعاد بـ',
    rsv_n_min: '{n} دقيقة', rsv_none: 'بدون', rsv_1h: 'ساعة', rsv_2h: 'ساعتين', rsv_1d: 'يوم', rsv_n_hours_pl: '{n} ساعات', rsv_n_hours: '{n} ساعة', rsv_half_h: 'نص ساعة',
    rsv_sec_zones: 'المناطق (Zones)', rsv_zones_on: 'العميل يختار المنطقة', rsv_zones_list: 'أسماء المناطق (مفصولة بفاصلة) — لازم تطابق خانة «المنطقة» في كل ترابيزة', rsv_zones_ph: 'داخلي، خارجي، View',
    rsv_sec_contact: 'التواصل لتأكيد الحجز', rsv_ctype: 'وسيلة التواصل', rsv_c_whatsapp: 'واتساب', rsv_c_instagram: 'انستجرام', rsv_c_phone: 'اتصال', rsv_c_link: 'رابط آخر (https)',
    rsv_cvalue: 'الرقم / اليوزر / الرابط', rsv_cvalue_ph: '+201001234567 أو username أو https://…', rsv_cnote: 'رسالة للعميل (مثلاً: ابعت صورة التحويل)',
    rsv_regen: 'تغيير لينك الحجز والمنيو (القديم هيبطل يشتغل)',
    rsv_v_hours: 'وقت الفتح والإقفال مينفعش يكونوا نفس الساعة', rsv_v_dur: 'مدة الحجز لازم تكون بين 15 و480 دقيقة', rsv_v_days: 'عدد الأيام بين 1 و180', rsv_v_zones: 'اكتب منطقة واحدة على الأقل',
    rsv_saved: 'تم حفظ إعدادات الحجز', rsv_regen_confirm: 'اللينك القديم وكود الـ QR المطبوع (الحجز والمنيو) هيبطلوا يشتغلوا. تكمل؟', rsv_regen_done: 'تم تغيير اللينك',
    rsv_tbl_zone: 'المنطقة / Zone (للحجز الأونلاين)', rsv_tbl_zone_ph: 'مثال: داخلي', rsv_tbl_bookable: 'متاحة للحجز الأونلاين',
    rsv_tbl_photo: 'صورة الترابيزة (بتظهر للعميل في صفحة الحجز)', rsv_tbl_photo_rm: 'حذف الصورة', rsv_tbl_photo_bad: 'الصورة غير صالحة (PNG/JPG/WEBP حتى 3MB)', rsv_tbl_photo_fail: 'تعذّر حفظ صورة الترابيزة',
    rsv_logo_fail: 'تعذّر رفع اللوجو لصفحة الحجز (الحجم كبير؟)',
    rsv_m_title: 'حجز يدوي', rsv_m_name: 'اسم الحجز', rsv_m_phone: 'رقم الموبايل (اختياري)', rsv_m_party: 'عدد الأفراد', rsv_m_date: 'اليوم', rsv_m_time: 'الساعة',
    rsv_m_dur: 'المدة', rsv_m_table: 'الترابيزة', rsv_m_auto: 'تلقائي (أصغر ترابيزة مناسبة)', rsv_m_tbl_opt: 'ترابيزة {n} ({c} أفراد)', rsv_m_notes: 'ملاحظات (اختياري)',
    rsv_m_saved: 'تم إضافة الحجز', rsv_m_v_name: 'اكتب اسم الحجز', rsv_m_v_time: 'اختار اليوم والساعة',
    perm_add_reservation: 'إضافة حجز يدوي'
});
Object.assign(translations.en, {
    rsv_title: 'Reservations', rsv_tab_pending: 'Pending', rsv_tab_upcoming: 'Upcoming', rsv_tab_today: 'Today', rsv_tab_history: 'History',
    rsv_empty: 'No reservations here',
    rsv_st_pending: 'Pending', rsv_st_confirmed: 'Confirmed', rsv_st_seated: 'Arrived', rsv_st_cancelled: 'Cancelled', rsv_st_no_show: 'No-show', rsv_st_expired: 'Expired',
    rsv_a_confirm: 'Confirm', rsv_a_cancel: 'Cancel', rsv_a_cancel_res: 'Cancel reservation', rsv_a_arrived: 'Customer arrived', rsv_a_noshow: "Customer didn't come", rsv_a_open_table: 'Open table',
    rsv_guests: '{n} guests', rsv_table_n: 'Table {n}', rsv_last_action: 'Last action: {n}', rsv_manual_tag: 'Manual',
    rsv_t_confirmed: 'Reservation confirmed', rsv_t_arrived: 'Arrival recorded', rsv_t_noshow: 'Reservation cancelled (no-show)', rsv_t_cancelled: 'Reservation cancelled',
    rsv_t_new: 'New reservation awaiting confirmation: {n}', rsv_c_noshow: "Confirm: the customer didn't come and the reservation will be cancelled?", rsv_c_cancel: 'Cancel this reservation?',
    rsv_bar_pending: '{n} pending', rsv_bar_up: '{n} upcoming', rsv_manual_btn: 'New reservation', rsv_pop_title: 'Reservation — Table {n}',
    rsv_e_bad_state: 'The reservation changed — list refreshed', rsv_e_conflict: 'The table was booked by someone else at that time', rsv_e_forbidden: "You don't have permission for this action",
    rsv_e_bad_hours: 'Invalid working hours', rsv_e_bad_zones: 'Invalid zones', rsv_e_bad_contact: 'Invalid contact details', rsv_e_bad_input: 'Invalid input',
    rsv_e_bad_name: 'Enter a valid name (2+ characters, no symbols)', rsv_e_bad_phone: 'Invalid phone number', rsv_e_bad_party: 'Invalid number of guests',
    rsv_e_bad_date: 'That time is not allowed', rsv_e_bad_table: 'Table not found', rsv_e_unavailable: 'No table is free at that time', rsv_e_bad_notes: 'Notes contain invalid characters',
    rsv_s_online: 'Online booking', rsv_s_on: 'Enabled', rsv_s_off: 'Off', rsv_s_link: 'Booking page link', rsv_s_copy: 'Copy link', rsv_s_print: 'Print / Save as PDF',
    rsv_s_open: 'Booking settings (hours, duration, zones, contact)', rsv_s_noplan: "Online booking isn't included in your plan — contact support to upgrade",
    rsv_s_loading: 'Loading…', rsv_s_fail: "Couldn't load booking settings (check your connection)", rsv_copied: 'Link copied', rsv_qr_fail: "Couldn't load the QR code",
    rsv_poster: 'Scan the code to book your table',
    rsv_set_title: 'Booking settings', rsv_enable: 'Enable online booking', rsv_hours: 'Working hours',
    rsv_d0: 'Sunday', rsv_d1: 'Monday', rsv_d2: 'Tuesday', rsv_d3: 'Wednesday', rsv_d4: 'Thursday', rsv_d5: 'Friday', rsv_d6: 'Saturday',
    rsv_hours_hint: 'If closing time is earlier than opening (e.g. 18:00 → 02:00) it means after midnight.',
    rsv_sec_booking: 'Booking', rsv_duration: 'Reservation duration', rsv_dur_custom: 'Custom…', rsv_dur_custom_ph: 'Minutes',
    rsv_step: 'Interval between offered times', rsv_every_min: 'Every {n} min', rsv_every_hour: 'Every hour',
    rsv_notice: 'Minimum notice before booking', rsv_days_ahead: 'Max days ahead',
    rsv_hold: 'Confirmation window (unconfirmed reservations expire automatically after this)', rsv_remind: 'Show the reservation marker on the table before the time by',
    rsv_n_min: '{n} min', rsv_none: 'None', rsv_1h: '1 hour', rsv_2h: '2 hours', rsv_1d: '1 day', rsv_n_hours_pl: '{n} hours', rsv_n_hours: '{n} hours', rsv_half_h: '30 min',
    rsv_sec_zones: 'Zones', rsv_zones_on: 'Customer chooses the zone', rsv_zones_list: "Zone names (comma-separated) — must match each table's Zone field", rsv_zones_ph: 'Indoor, Outdoor, View',
    rsv_sec_contact: 'Contact to confirm the booking', rsv_ctype: 'Contact method', rsv_c_whatsapp: 'WhatsApp', rsv_c_instagram: 'Instagram', rsv_c_phone: 'Phone call', rsv_c_link: 'Other link (https)',
    rsv_cvalue: 'Number / username / link', rsv_cvalue_ph: '+201001234567, username or https://…', rsv_cnote: 'Message to the customer (e.g. send the transfer receipt)',
    rsv_regen: 'Change booking & menu link (the old one will stop working)',
    rsv_v_hours: "Opening and closing time can't be the same", rsv_v_dur: 'Duration must be between 15 and 480 minutes', rsv_v_days: 'Days must be between 1 and 180', rsv_v_zones: 'Enter at least one zone',
    rsv_saved: 'Booking settings saved', rsv_regen_confirm: 'The old link and printed QR codes (booking and menu) will stop working. Continue?', rsv_regen_done: 'Link changed',
    rsv_tbl_zone: 'Zone (for online booking)', rsv_tbl_zone_ph: 'e.g. Indoor', rsv_tbl_bookable: 'Available for online booking',
    rsv_tbl_photo: 'Table photo (shown to customers on the booking page)', rsv_tbl_photo_rm: 'Remove photo', rsv_tbl_photo_bad: 'Invalid image (PNG/JPG/WEBP up to 3MB)', rsv_tbl_photo_fail: "Couldn't save the table photo",
    rsv_logo_fail: "Couldn't upload the logo to the booking page (too large?)",
    rsv_m_title: 'Manual reservation', rsv_m_name: 'Reservation name', rsv_m_phone: 'Phone (optional)', rsv_m_party: 'Guests', rsv_m_date: 'Date', rsv_m_time: 'Time',
    rsv_m_dur: 'Duration', rsv_m_table: 'Table', rsv_m_auto: 'Automatic (smallest suitable table)', rsv_m_tbl_opt: 'Table {n} ({c} seats)', rsv_m_notes: 'Notes (optional)',
    rsv_m_saved: 'Reservation added', rsv_m_v_name: 'Enter the reservation name', rsv_m_v_time: 'Pick a date and time',
    perm_add_reservation: 'Add manual reservation'
});

let reservations = [], rsvSettings = null, rsvLast = 0, rsvSetLast = 0, rsvLogoTried = false;
let rsvTab = 'pending', rsvBackDays = 1.5, rsvPopupTable = null, rsvSeen = null, rsvPhotoChange;
const RSV_STATUS_CLS = { pending: 'badge-warning', confirmed: 'badge-success', seated: 'badge-info', cancelled: 'badge-cancelled', no_show: 'badge-cancelled', expired: 'badge-inactive' };
const RSV_DAY_ORDER = [6, 0, 1, 2, 3, 4, 5];

function rsvAllowed() { return !!currentUser && hasPermission('tables') && planHas('reservations'); }
function rsvCanAdd() { return !!currentUser && hasPermission('add_reservation') && planHas('reservations'); }
function rsvLoc() { return currentLang === 'ar' ? 'ar-EG' : 'en-US'; }
function rsvTime(iso) { return new Date(iso).toLocaleTimeString(rsvLoc(), { hour: 'numeric', minute: '2-digit' }); }
function rsvDay(iso) { return new Date(iso).toLocaleDateString(rsvLoc(), { weekday: 'long', day: 'numeric', month: 'long' }); }
function rsvMin(m) {
    if (m < 60) return t('rsv_n_min', { n: m });
    if (m === 60) return t('rsv_1h');
    if (m === 120) return t('rsv_2h');
    if (m === 1440) return t('rsv_1d');
    const h = m / 60;
    return t(Number.isInteger(h) && h <= 10 ? 'rsv_n_hours_pl' : 'rsv_n_hours', { n: String(+h.toFixed(1)) });
}
function rsvBookingLink() {
    if (!rsvSettings || !rsvSettings.slug) return '';
    return location.origin + location.pathname.replace(/[^/]*$/, '') + 'Book.html?s=' + encodeURIComponent(rsvSettings.slug);
}
function rsvErrMsg(e) {
    const m = String((e && (e.message || e.error)) || e || '');
    const k = 'rsv_e_' + ((m.match(/[a-z_]+/) || [''])[0]);
    return translations[currentLang][k] ? t(k) : t('error_general');
}
function rsvErrKey(code) { const k = 'rsv_e_' + code; return translations[currentLang][k] ? t(k) : t('error_general'); }

async function loadRsvSettings(force) {
    if (!rsvAllowed()) return;
    if (!force && rsvSettings && Date.now() - rsvSetLast < 300000) return;
    try { rsvSettings = await rpc('rsv_get_settings'); rsvSetLast = Date.now(); } catch (e) { /* أوفلاين أو الميزة مش متفعّلة */ }
    // مزامنة لوجو الجهاز مرة واحدة مع صفحة الحجز العامة
    if (rsvSettings && !rsvSettings.has_logo && businessLogo && !rsvLogoTried && hasPermission('settings')) { rsvLogoTried = true; rsvSyncLogo(businessLogo); }
}
function rsvSyncLogo(img) {
    if (!currentUser || !hasPermission('settings') || !navigator.onLine) return;
    rpc('rsv_set_logo', { p_image: img || null }).then(() => { if (rsvSettings) rsvSettings.has_logo = !!img; })
        .catch(() => showToast(t('rsv_logo_fail'), 'error'));
}

async function loadReservations(force) {
    if (!rsvAllowed()) return;
    if (!force && Date.now() - rsvLast < 15000) return;
    rsvLast = Date.now();
    try {
        await loadRsvSettings(false);
        const from = new Date(Date.now() - rsvBackDays * 86400000).toISOString();
        const to = new Date(Date.now() + 90 * 86400000).toISOString();
        const list = await rpc('rsv_list', { p_from: from, p_to: to });
        if (!Array.isArray(list)) return;
        reservations = list;
        const pend = new Set(list.filter(r => r.status === 'pending').map(r => r.id));
        if (rsvSeen) list.filter(r => r.status === 'pending' && !rsvSeen.has(r.id)).forEach(r => showToast(t('rsv_t_new', { n: r.customer_name }), 'success'));
        rsvSeen = pend;
        updateRsvBadge();
        if (rsvPopupTable) renderRsvPopup();
        if (document.querySelector('.view.active')?.id === 'view-reservations') renderReservationsView();
    } catch (e) { /* أوفلاين: نفضل على آخر نسخة */ }
}

function updateRsvMenu() {
    const it = document.getElementById('rsvMenuItem');
    if (it) it.style.display = rsvAllowed() ? '' : 'none';
}
function updateRsvBadge() {
    const n = reservations.filter(r => r.status === 'pending').length;
    const b = document.getElementById('rsvBadge');
    if (b) { b.textContent = n; b.hidden = !n; }
    const bar = document.getElementById('rsvTablesBar');
    if (!bar) return;
    const up = reservations.filter(r => r.status === 'confirmed' && new Date(r.ends_at) > new Date()).length;
    const add = rsvCanAdd();
    if (!rsvAllowed() || (!n && !up && !add)) { bar.innerHTML = ''; return; }
    bar.innerHTML = `<div class="rsv-bar" data-act="gores"><span><i class="fa-solid fa-calendar-check"></i> ${t('rsv_title')}${n ? ` — <b>${n}</b> ${t('rsv_bar_pending', { n: '' }).trim()}` : ''}${up ? ` · ${t('rsv_bar_up', { n: up })}` : ''}</span>${add ? `<button type="button" class="btn btn-primary btn-xs" data-act="manual"><i class="fa-solid fa-plus"></i> ${t('rsv_manual_btn')}</button>` : ''}</div>`;
}

// ---------- علامة الحجز فوق الترابيزة ----------
function rsvTableHasOrder(tableId) {
    return Object.values(orders).some(o => o.table_id === tableId && !['completed', 'cancelled', 'paid'].includes(o.status));
}
function rsvForTable(tableId, hoursAhead) {
    const now = Date.now(), lim = now + hoursAhead * 3600000;
    return reservations.filter(r => r.table_id === tableId && (
        (r.status === 'confirmed' && new Date(r.ends_at) > now && new Date(r.starts_at) <= lim) ||
        (r.status === 'seated' && new Date(r.ends_at) > now && !rsvTableHasOrder(tableId))
    )).sort((a, b) => new Date(a.starts_at) - new Date(b.starts_at));
}
function attachRsvMarker(card, table) {
    if (!rsvAllowed() || !rsvSettings) return;
    const lead = (Number(rsvSettings.remind_before_min) || 60) * 60000, now = Date.now();
    const r = rsvForTable(table.id, 12).find(x => x.status === 'seated' || now >= new Date(x.starts_at) - lead);
    if (!r) return;
    const late = r.status === 'confirmed' && now >= new Date(r.starts_at);
    const m = document.createElement('button');
    m.type = 'button';
    m.className = 'rsv-marker' + (late ? ' late' : '') + (r.status === 'seated' ? ' seated' : '');
    m.innerHTML = `<i class="fa-solid fa-calendar-check"></i> ${escapeHtml(rsvTime(r.starts_at))}`;
    m.onclick = (ev) => { ev.stopPropagation(); openRsvPopup(table.id); };
    card.appendChild(m);
}

// ---------- Popup صغير قابل للتحريك ----------
function ensureRsvPopup() {
    let p = document.getElementById('rsvPopup');
    if (p) return p;
    p = document.createElement('div');
    p.id = 'rsvPopup';
    p.innerHTML = '<div class="rsv-pop-head"><span id="rsvPopTitle"></span><button type="button" class="close-x" id="rsvPopClose"><i class="fa-solid fa-xmark"></i></button></div><div class="rsv-pop-body" id="rsvPopBody"></div>';
    document.body.appendChild(p);
    const head = p.querySelector('.rsv-pop-head');
    let dx = 0, dy = 0, drag = false;
    head.addEventListener('pointerdown', e => {
        if (e.target.closest('button')) return;
        drag = true; const r = p.getBoundingClientRect(); dx = e.clientX - r.left; dy = e.clientY - r.top;
        head.setPointerCapture(e.pointerId); head.style.cursor = 'grabbing';
    });
    head.addEventListener('pointermove', e => {
        if (!drag) return;
        p.style.left = Math.max(4, Math.min(window.innerWidth - p.offsetWidth - 4, e.clientX - dx)) + 'px';
        p.style.top = Math.max(4, Math.min(window.innerHeight - 60, e.clientY - dy)) + 'px';
    });
    const end = () => { drag = false; head.style.cursor = 'grab'; };
    head.addEventListener('pointerup', end); head.addEventListener('pointercancel', end);
    document.getElementById('rsvPopClose').onclick = closeRsvPopup;
    p.addEventListener('click', rsvClick);
    p.style.top = '90px'; p.style.left = Math.max(8, window.innerWidth - 332) + 'px';
    return p;
}
function openRsvPopup(tableId) { rsvPopupTable = tableId; renderRsvPopup(); }
function closeRsvPopup() { rsvPopupTable = null; const p = document.getElementById('rsvPopup'); if (p) p.classList.remove('show'); }
function renderRsvPopup() {
    if (!rsvPopupTable) return;
    const list = rsvForTable(rsvPopupTable, 12);
    if (!list.length) { closeRsvPopup(); return; }
    const p = ensureRsvPopup(), tb = tables.find(x => x.id === rsvPopupTable);
    document.getElementById('rsvPopTitle').textContent = t('rsv_pop_title', { n: tb ? tb.number : '' });
    document.getElementById('rsvPopBody').innerHTML = list.map(r => rsvCardInner(r, true)).join('');
    p.classList.add('show');
}

// ---------- كروت الحجز (الصفحة + الـ popup) ----------
function rsvBtn(act, id, label, cls) {
    return `<button type="button" class="btn ${cls} btn-sm" data-act="${act}" data-id="${safeId(id)}">${label}</button>`;
}
function rsvCardInner(r, inPopup) {
    const cls = RSV_STATUS_CLS[r.status] || 'badge-inactive';
    const label = translations[currentLang]['rsv_st_' + r.status] ? t('rsv_st_' + r.status) : escapeHtml(r.status);
    const started = Date.now() >= new Date(r.starts_at);
    let acts = '';
    if (r.status === 'pending') acts = rsvBtn('confirm', r.id, t('rsv_a_confirm'), 'btn-primary') + rsvBtn('cancel', r.id, t('rsv_a_cancel'), 'btn-ghost');
    else if (r.status === 'confirmed') acts = started
        ? rsvBtn('arrived', r.id, t('rsv_a_arrived'), 'btn-primary') + rsvBtn('noshow', r.id, t('rsv_a_noshow'), 'btn-danger')
        : rsvBtn('cancel', r.id, t('rsv_a_cancel_res'), 'btn-ghost');
    else if (r.status === 'seated' && r.table_id) acts = `<button type="button" class="btn btn-primary btn-sm" data-act="opentable" data-table="${safeId(r.table_id)}">${t('rsv_a_open_table')}</button>`;
    const when = inPopup ? `${escapeHtml(rsvTime(r.starts_at))} – ${escapeHtml(rsvTime(r.ends_at))}` : `${escapeHtml(rsvDay(r.starts_at))} · ${escapeHtml(rsvTime(r.starts_at))} – ${escapeHtml(rsvTime(r.ends_at))}`;
    return `<div class="${inPopup ? 'rsv-pop-item' : ''}">
        <div class="rsv-head"><span class="rsv-name">${escapeHtml(r.customer_name)}${r.source === 'staff' ? ` <span class="badge badge-gold">${t('rsv_manual_tag')}</span>` : ''}</span><span class="badge ${cls}">${label}</span></div>
        <div class="rsv-meta">
            <div><i class="fa-regular fa-clock"></i> ${when}</div>
            <div><i class="fa-solid fa-users"></i> ${t('rsv_guests', { n: Number(r.party_size) || 0 })} · <i class="fa-solid fa-chair"></i> ${t('rsv_table_n', { n: escapeHtml(r.table_label || '—') })}${r.zone ? ' · ' + escapeHtml(r.zone) : ''}</div>
            ${r.phone ? `<div><i class="fa-solid fa-phone"></i> <a href="tel:${escapeHtml(r.phone)}" dir="ltr">${escapeHtml(r.phone)}</a></div>` : ''}
            ${r.notes ? `<div><i class="fa-regular fa-note-sticky"></i> ${escapeHtml(r.notes)}</div>` : ''}
            ${r.handled_by ? `<div class="rsv-hint">${t('rsv_last_action', { n: escapeHtml(r.handled_by) })}</div>` : ''}
        </div>
        ${acts ? `<div class="rsv-actions">${acts}</div>` : ''}
    </div>`;
}

function rsvTabs() {
    const now = Date.now(), live = r => new Date(r.ends_at) > now;
    const day0 = new Date(); day0.setHours(0, 0, 0, 0); const day1 = day0.getTime() + 86400000;
    return [
        ['pending', t('rsv_tab_pending'), r => r.status === 'pending'],
        ['upcoming', t('rsv_tab_upcoming'), r => (r.status === 'confirmed' || r.status === 'seated') && live(r)],
        ['today', t('rsv_tab_today'), r => { const s = new Date(r.starts_at).getTime(); return s >= day0 && s < day1; }],
        ['history', t('rsv_tab_history'), r => !(['pending', 'confirmed', 'seated'].includes(r.status) && live(r))]
    ];
}
function renderReservationsView() {
    const tabs = rsvTabs(), cur = tabs.find(x => x[0] === rsvTab) || tabs[0];
    const tb = document.getElementById('rsvTabs'), box = document.getElementById('rsvList'), bar = document.getElementById('rsvToolbar');
    if (!tb || !box) return;
    if (bar) bar.innerHTML = rsvCanAdd() ? `<button type="button" class="btn btn-primary btn-sm" data-act="manual"><i class="fa-solid fa-plus"></i> ${t('rsv_manual_btn')}</button>` : '';
    tb.innerHTML = tabs.map(x => {
        const n = x[0] === 'history' ? '' : ` (${reservations.filter(x[2]).length})`;
        return `<button type="button" class="btn ${x[0] === cur[0] ? 'active' : ''}" data-act="tab" data-tab="${x[0]}">${x[1]}${n}</button>`;
    }).join('');
    const list = reservations.filter(cur[2]);
    if (cur[0] === 'history') list.reverse();
    box.innerHTML = list.length ? list.map(r => `<div class="rsv-card">${rsvCardInner(r, false)}</div>`).join('')
        : `<div class="empty" style="padding:20px;">${t('rsv_empty')}</div>`;
}

async function rsvClick(ev) {
    const b = ev.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act, id = safeId(b.dataset.id);
    if (act === 'manual') { ev.stopPropagation(); openRsvManual(); return; }
    if (act === 'gores') { navigateTo('view-reservations'); return; }
    if (act === 'tab') {
        rsvTab = b.dataset.tab;
        const want = rsvTab === 'history' ? 30 : 1.5;
        if (want !== rsvBackDays) { rsvBackDays = want; await loadReservations(true); }
        renderReservationsView(); return;
    }
    if (act === 'opentable') { closeRsvPopup(); openTableSheet(safeId(b.dataset.table)); return; }
    if (!id || !requireOnline()) return;
    const map = {
        confirm: ['rsv_confirm', 'rsv_t_confirmed'], arrived: ['rsv_arrived', 'rsv_t_arrived'],
        noshow: ['rsv_noshow', 'rsv_t_noshow'], cancel: ['rsv_cancel', 'rsv_t_cancelled']
    }[act];
    if (!map) return;
    if ((act === 'cancel' || act === 'noshow') && !confirm(t(act === 'noshow' ? 'rsv_c_noshow' : 'rsv_c_cancel'))) return;
    b.disabled = true;
    try {
        const r = await rpc(map[0], { p_id: id });
        if (r && r.error) showToast(rsvErrKey(r.error), 'error');
        else {
            showToast(t(map[1]), 'success');
            if (act === 'arrived' && r.table_id) { closeRsvPopup(); await loadReservations(true); renderTables(); navigateTo('view-tables'); openTableSheet(safeId(r.table_id)); return; }
        }
    } catch (e) { showToast(rsvErrMsg(e), 'error'); }
    await loadReservations(true);
    renderReservationsView(); renderTables();
}
document.addEventListener('click', e => { if (e.target.closest('#view-reservations') || e.target.closest('#rsvTablesBar')) rsvClick(e); });

// ---------- حجز يدوي من الكاشير ----------
function openRsvManual() {
    if (!rsvCanAdd()) return;
    const d = new Date(Date.now() + 15 * 60000); d.setMinutes(Math.ceil(d.getMinutes() / 15) * 15, 0, 0);
    const pad = n => String(n).padStart(2, '0');
    const today = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, hhmm = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const def = (rsvSettings && rsvSettings.duration_min) || 90;
    const durs = [...new Set([30, 45, 60, 90, 120, 150, 180, def])].sort((a, b) => a - b);
    document.getElementById('rsvManualBody').innerHTML = `
        <div class="field"><label>${t('rsv_m_name')}</label><input type="text" id="rsvMName" maxlength="60"></div>
        <div class="field"><label>${t('rsv_m_phone')}</label><input type="tel" id="rsvMPhone" maxlength="20" dir="ltr" class="mono"></div>
        <div class="field"><label>${t('rsv_m_party')}</label><input type="number" id="rsvMParty" min="1" max="50" value="2" class="mono"></div>
        <div class="field"><label>${t('rsv_m_date')}</label><input type="date" id="rsvMDate" value="${today}"></div>
        <div class="field"><label>${t('rsv_m_time')}</label><input type="time" id="rsvMTime" value="${hhmm}"></div>
        <div class="field"><label>${t('rsv_m_dur')}</label><select id="rsvMDur">${durs.map(m => `<option value="${m}" ${m === def ? 'selected' : ''}>${rsvMin(m)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('rsv_m_table')}</label><select id="rsvMTable"><option value="">${t('rsv_m_auto')}</option>${[...tables].sort((a, b) => a.number - b.number).map(x => `<option value="${safeId(x.id)}">${t('rsv_m_tbl_opt', { n: escapeHtml(x.number), c: Number(x.capacity) || 4 })}</option>`).join('')}</select></div>
        <div class="field"><label>${t('rsv_m_notes')}</label><textarea id="rsvMNotes" maxlength="200" rows="2"></textarea></div>
        <button class="btn btn-primary btn-block" id="rsvMSave">${t('save')}</button>
        <div class="error-text" id="rsvManualError"></div>`;
    document.getElementById('rsvMSave').onclick = saveRsvManual;
    openSheet('rsvManualOverlay');
}
async function saveRsvManual() {
    if (!requireOnline()) return;
    const g = id => document.getElementById(id), err = g('rsvManualError'); err.textContent = '';
    const name = g('rsvMName').value.trim();
    if (name.length < 2) { err.textContent = t('rsv_m_v_name'); return; }
    if (!g('rsvMDate').value || !g('rsvMTime').value) { err.textContent = t('rsv_m_v_time'); return; }
    const start = new Date(g('rsvMDate').value + 'T' + g('rsvMTime').value);
    if (isNaN(+start)) { err.textContent = t('rsv_m_v_time'); return; }
    const btn = g('rsvMSave'); btn.disabled = true;
    try {
        const r = await rpc('rsv_staff_create', {
            p_name: name, p_phone: g('rsvMPhone').value.trim(), p_party: parseInt(g('rsvMParty').value, 10) || 0, p_start: start.toISOString(),
            p_table: g('rsvMTable').value || null, p_duration: parseInt(g('rsvMDur').value, 10), p_notes: g('rsvMNotes').value.trim() || null
        });
        if (r && r.error) { err.textContent = rsvErrKey(r.error); btn.disabled = false; return; }
        closeSheet('rsvManualOverlay'); showToast(t('rsv_m_saved'), 'success');
        await loadReservations(true); renderReservationsView(); renderTables();
    } catch (e) { err.textContent = rsvErrMsg(e); }
    btn.disabled = false;
}

// ---------- قسم الإعدادات: ملخص + لينك + QR ----------
async function renderRsvSettingsSummary() {
    const el = document.getElementById('rsvSettingsSummary');
    if (!el) return;
    if (!planHas('reservations')) { el.innerHTML = `<div class="empty" style="padding:12px;">${t('rsv_s_noplan')}</div>`; return; }
    if (!rsvSettings) {
        el.innerHTML = `<div class="empty" style="padding:12px;">${t('rsv_s_loading')}</div>`;
        await loadRsvSettings(true);
        if (!rsvSettings) { el.innerHTML = `<div class="empty" style="padding:12px;">${t('rsv_s_fail')}</div>`; return; }
    }
    const s = rsvSettings, link = rsvBookingLink();
    const gb = document.getElementById('rsvGroupBadge');
    if (gb) { gb.hidden = false; gb.textContent = s.enabled ? t('rsv_s_on') : t('rsv_s_off'); gb.className = 'badge ' + (s.enabled ? 'badge-success' : 'badge-inactive'); }
    el.innerHTML = `
        <div class="list-row"><div class="row-title">${t('rsv_s_online')}</div><div class="row-value"><span class="badge ${s.enabled ? 'badge-success' : 'badge-inactive'}">${s.enabled ? t('rsv_s_on') : t('rsv_s_off')}</span></div></div>
        <div class="list-row"><div><div class="row-title">${t('rsv_s_link')}</div><div class="row-sub mono" dir="ltr" style="word-break:break-all;">${escapeHtml(link)}</div></div></div>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:10px 0;">
            <img alt="QR" width="130" height="130" style="background:#fff;padding:6px;border-radius:10px;" src="https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(link)}">
            <div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:150px;">
                <button class="btn btn-ghost btn-sm" onclick="copyRsvLink()"><i class="fa-regular fa-copy"></i> ${t('rsv_s_copy')}</button>
                <button class="btn btn-ghost btn-sm" onclick="printRsvPoster()"><i class="fa-solid fa-file-pdf"></i> ${t('rsv_s_print')}</button>
            </div>
        </div>
        <button class="btn btn-primary btn-sm btn-block" onclick="openRsvSettings()"><i class="fa-solid fa-sliders"></i> ${t('rsv_s_open')}</button>`;
}
function copyRsvLink() {
    const l = rsvBookingLink();
    (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(() => showToast(t('rsv_copied'), 'success'), () => showToast(l, 'success'));
}
function printRsvPoster() {
    const link = rsvBookingLink(); if (!link) return;
    const p = document.getElementById('rsvPoster');
    p.innerHTML = `<div class="rsv-poster-in"><h1>${escapeHtml(business.name)}</h1><p>${t('rsv_poster')}</p><img alt="QR" src="https://api.qrserver.com/v1/create-qr-code/?size=720x720&margin=10&data=${encodeURIComponent(link)}"><div class="rsv-poster-link">${escapeHtml(link)}</div></div>`;
    const img = p.querySelector('img');
    const go = () => { document.body.classList.add('printing-rsv'); window.addEventListener('afterprint', () => document.body.classList.remove('printing-rsv'), { once: true }); window.print(); };
    if (img.complete && img.naturalWidth) go(); else { img.onload = go; img.onerror = () => showToast(t('rsv_qr_fail'), 'error'); }
}

// ---------- شيت إعدادات الحجز ----------
function openRsvSettings() {
    if (!rsvSettings) return;
    const s = rsvSettings, hrs = {};
    (s.work_hours || []).forEach(h => { hrs[h.d] = h; });
    const sel = (id, val, opts) => `<select id="${id}">${opts.map(o => `<option value="${o[0]}" ${String(o[0]) === String(val) ? 'selected' : ''}>${o[1]}</option>`).join('')}</select>`;
    const presets = [30, 45, 60, 90, 120, 150, 180], isCustom = !presets.includes(s.duration_min);
    const minOpts = arr => arr.map(m => [m, m === 0 ? t('rsv_none') : rsvMin(m)]);
    document.getElementById('rsvSettingsBody').innerHTML = `
        <div class="field"><label class="rsv-check"><input type="checkbox" id="rsvEnabled" ${s.enabled ? 'checked' : ''}> <span>${t('rsv_enable')}</span></label></div>
        <div class="section-title">${t('rsv_hours')}</div>
        ${RSV_DAY_ORDER.map(d => { const h = hrs[d] || { open: true, from: '10:00', to: '23:00' }; return `
            <div class="list-row" style="gap:6px;flex-wrap:wrap;">
                <label class="rsv-check" style="min-width:90px;"><input type="checkbox" data-wh-open="${d}" ${h.open ? 'checked' : ''}> <span>${t('rsv_d' + d)}</span></label>
                <span dir="ltr"><input type="time" data-wh-from="${d}" value="${escapeHtml(h.from)}"> → <input type="time" data-wh-to="${d}" value="${escapeHtml(h.to)}"></span>
            </div>`; }).join('')}
        <div class="rsv-hint">${t('rsv_hours_hint')}</div>
        <div class="section-title">${t('rsv_sec_booking')}</div>
        <div class="field"><label>${t('rsv_duration')}</label>${sel('rsvDur', isCustom ? 'custom' : s.duration_min, presets.map(m => [m, rsvMin(m)]).concat([['custom', t('rsv_dur_custom')]]))}
            <input type="number" id="rsvDurCustom" min="15" max="480" step="5" class="mono" style="margin-top:6px;${isCustom ? '' : 'display:none;'}" value="${s.duration_min}" placeholder="${t('rsv_dur_custom_ph')}"></div>
        <div class="field"><label>${t('rsv_step')}</label>${sel('rsvStep', s.slot_step_min, [15, 30, 60].map(m => [m, m === 60 ? t('rsv_every_hour') : t('rsv_every_min', { n: m })]))}</div>
        <div class="field"><label>${t('rsv_notice')}</label>${sel('rsvNotice', s.min_notice_min, minOpts([0, 30, 60, 120, 240, 720, 1440]))}</div>
        <div class="field"><label>${t('rsv_days_ahead')}</label><input type="number" id="rsvDays" min="1" max="180" class="mono" value="${s.max_days_ahead}"></div>
        <div class="field"><label>${t('rsv_hold')}</label>${sel('rsvHold', s.hold_min, minOpts([15, 30, 60, 120, 240, 720]))}</div>
        <div class="field"><label>${t('rsv_remind')}</label>${sel('rsvRemind', s.remind_before_min, minOpts([30, 60, 120]))}</div>
        <div class="section-title">${t('rsv_sec_zones')}</div>
        <div class="field"><label class="rsv-check"><input type="checkbox" id="rsvZonesOn" ${s.zones_enabled ? 'checked' : ''}> <span>${t('rsv_zones_on')}</span></label></div>
        <div class="field"><label>${t('rsv_zones_list')}</label><input type="text" id="rsvZones" maxlength="300" placeholder="${t('rsv_zones_ph')}" value="${escapeHtml((s.zones || []).join('، '))}"></div>
        <div class="section-title">${t('rsv_sec_contact')}</div>
        <div class="field"><label>${t('rsv_ctype')}</label>${sel('rsvCType', s.contact_type, [['whatsapp', t('rsv_c_whatsapp')], ['instagram', t('rsv_c_instagram')], ['phone', t('rsv_c_phone')], ['link', t('rsv_c_link')]])}</div>
        <div class="field"><label>${t('rsv_cvalue')}</label><input type="text" id="rsvCValue" maxlength="300" dir="ltr" value="${escapeHtml(s.contact_value)}" placeholder="${t('rsv_cvalue_ph')}"></div>
        <div class="field"><label>${t('rsv_cnote')}</label><textarea id="rsvCNote" maxlength="300" rows="2">${escapeHtml(s.contact_note)}</textarea></div>
        <button class="btn btn-primary btn-block" onclick="saveRsvSettings()">${t('save')}</button>
        <button class="btn btn-ghost btn-block" style="margin-top:8px;" onclick="regenRsvSlug()"><i class="fa-solid fa-rotate"></i> ${t('rsv_regen')}</button>
        <div class="error-text" id="rsvSettingsError"></div>`;
    document.getElementById('rsvDur').onchange = function () { document.getElementById('rsvDurCustom').style.display = this.value === 'custom' ? '' : 'none'; };
    openSheet('rsvSettingsOverlay');
}
async function saveRsvSettings() {
    if (!requireOnline()) return;
    const err = document.getElementById('rsvSettingsError'); err.textContent = '';
    const g = id => document.getElementById(id);
    const work_hours = RSV_DAY_ORDER.map(d => ({
        d, open: document.querySelector(`[data-wh-open="${d}"]`).checked,
        from: document.querySelector(`[data-wh-from="${d}"]`).value || '10:00', to: document.querySelector(`[data-wh-to="${d}"]`).value || '23:00'
    }));
    if (work_hours.some(h => h.open && h.from === h.to)) { err.textContent = t('rsv_v_hours'); return; }
    const dur = g('rsvDur').value === 'custom' ? parseInt(g('rsvDurCustom').value, 10) : parseInt(g('rsvDur').value, 10);
    if (!(dur >= 15 && dur <= 480)) { err.textContent = t('rsv_v_dur'); return; }
    const days = parseInt(g('rsvDays').value, 10);
    if (!(days >= 1 && days <= 180)) { err.textContent = t('rsv_v_days'); return; }
    const zones = g('rsvZones').value.split(/[,،\n]/).map(x => x.trim()).filter(Boolean);
    if (g('rsvZonesOn').checked && !zones.length) { err.textContent = t('rsv_v_zones'); return; }
    const cfg = {
        enabled: g('rsvEnabled').checked, work_hours, duration_min: dur, slot_step_min: parseInt(g('rsvStep').value, 10),
        min_notice_min: parseInt(g('rsvNotice').value, 10), max_days_ahead: days, hold_min: parseInt(g('rsvHold').value, 10),
        remind_before_min: parseInt(g('rsvRemind').value, 10), zones_enabled: g('rsvZonesOn').checked, zones,
        contact_type: g('rsvCType').value, contact_value: g('rsvCValue').value.trim(), contact_note: g('rsvCNote').value.trim()
    };
    try {
        rsvSettings = await rpc('rsv_save_settings', { p_cfg: cfg }); rsvSetLast = Date.now();
        closeSheet('rsvSettingsOverlay'); showToast(t('rsv_saved'), 'success');
        renderRsvSettingsSummary(); renderTables();
    } catch (e) { err.textContent = rsvErrMsg(e); }
}
async function regenRsvSlug() {
    if (!requireOnline() || !confirm(t('rsv_regen_confirm'))) return;
    try { rsvSettings = await rpc('rsv_regen_slug'); closeSheet('rsvSettingsOverlay'); renderRsvSettingsSummary(); showToast(t('rsv_regen_done'), 'success'); }
    catch (e) { showToast(rsvErrMsg(e), 'error'); }
}

// ---------- حقول الترابيزة: Zone + متاحة للحجز + صورة ----------
function rsvTableSheetInit(table) {
    rsvPhotoChange = undefined;
    const area = document.getElementById('editTableArea'), bk = document.getElementById('editTableBookable');
    const prev = document.getElementById('editTablePhotoPreview'), rm = document.getElementById('editTablePhotoRemove'), file = document.getElementById('editTablePhoto');
    if (!area) return;
    area.placeholder = t('rsv_tbl_zone_ph');
    area.value = (table && table.area) || '';
    bk.checked = table ? table.bookable !== false : true;
    file.value = ''; prev.hidden = true; prev.removeAttribute('src'); rm.hidden = true;
    const zs = new Set([...(rsvSettings && rsvSettings.zones || []), ...tables.map(x => x.area).filter(Boolean)]);
    document.getElementById('tableZonesList').innerHTML = [...zs].map(z => `<option value="${escapeHtml(z)}"></option>`).join('');
    if (table && table.id) rpc('rsv_table_photo', { p_table: table.id }).then(img => {
        if (rsvPhotoChange === undefined && safeImg(img)) { prev.src = safeImg(img); prev.hidden = false; rm.hidden = false; }
    }).catch(() => {});
    file.onchange = () => {
        const f = file.files && file.files[0]; if (!f) return;
        const rd = new SafeImageReader();
        rd.onload = ev => { rsvPhotoChange = ev.target.result; prev.src = rsvPhotoChange; prev.hidden = false; rm.hidden = false; };
        rd.onerror = () => { showToast(t('rsv_tbl_photo_bad'), 'error'); file.value = ''; };
        rd.readAsDataURL(f);
    };
    rm.onclick = () => { rsvPhotoChange = ''; prev.hidden = true; prev.removeAttribute('src'); rm.hidden = true; file.value = ''; };
}
async function rsvSaveTablePhoto(tableId) {
    if (rsvPhotoChange === undefined || !tableId) return;
    try { await rpc('rsv_set_table_photo', { p_table: tableId, p_image: rsvPhotoChange || null }); }
    catch (e) { showToast(t('rsv_tbl_photo_fail'), 'error'); }
    rsvPhotoChange = undefined;
}

// ---------- مجموعات الإعدادات (toggles) ----------
function rsvSetOpenState() { try { return JSON.parse(localStorage.getItem('nizam_set_open') || '{}') || {}; } catch (e) { return {}; } }
document.addEventListener('toggle', e => {
    const d = e.target;
    if (!d || !d.matches || !d.matches('details.set-group')) return;
    const s = rsvSetOpenState(); s[d.dataset.key] = d.open;
    try { localStorage.setItem('nizam_set_open', JSON.stringify(s)); } catch (err) { /* ignore */ }
}, true);
Object.assign(translations.ar, { set_g_appearance: 'المظهر والشعار' });
Object.assign(translations.en, { set_g_appearance: 'Appearance & logo' });

// ---------- ترجمات الهوية ----------
Object.assign(translations.ar, {
    edit_logo: 'تعديل الشعار والهوية', auto_theme: 'تطبيق ألوان الشعار على النظام كله (اختياري)',
    logo_auto_fit: 'المقاس بيتظبط تلقائياً: الهوامش الفاضية بتتشال والصورة بتظهر كاملة من غير قص.',
    brand_primary: 'اللون الرئيسي', brand_secondary: 'اللون الثانوي', brand_accent: 'اللون الفرعي',
    brand_reset: 'استرجاع ألوان الشعار', brand_font_missing: 'ملف الخط ده مش لاقيه على الموقع. اتأكد إن ملفات vendor/fonts اترفعت، وبعدين اعمل تحديث للصفحة (Ctrl+Shift+R).', brand_font: 'الخط', brand_sync_fail: 'اتحفظت الهوية على الجهاز بس، تعذّر رفعها للسيرفر (شغّل ملف brand.sql؟)'
});
Object.assign(translations.en, {
    edit_logo: 'Edit logo & brand', auto_theme: 'Apply logo colors to the whole system (optional)',
    logo_auto_fit: 'Size is adjusted automatically: empty margins are trimmed and the image is never cropped.',
    brand_primary: 'Primary color', brand_secondary: 'Secondary color', brand_accent: 'Accent color',
    brand_reset: 'Reset to logo colors', brand_font_missing: 'This font file was not found on the site. Make sure vendor/fonts was uploaded, then hard-refresh (Ctrl+Shift+R).', brand_font: 'Font', brand_sync_fail: 'Brand saved on this device only; uploading to the server failed (did you run brand.sql?)'
});


// ============================================================
// EXTERNAL ORDERS — تيك أواي + ديليفري
// (الصالة ما اتغيرتش؛ ده نوع طلب جديد من غير ترابيزة)
// ============================================================
const OT_ICON = { takeaway: 'fa-bag-shopping', delivery: 'fa-motorcycle', dine_in: 'fa-chair' };
let _extDraft = null;            // أوردر خارجي بيتكتب دلوقتي { type }
let deliveryZones = [], deliveryDrivers = [];

function otConfig(type) { return ((business && business.order_types) || {})[type] || {}; }
function otEnabled(type) { return otConfig(type).enabled === true; }
function otName(type) { return t(type === 'takeaway' ? 'ot_takeaway' : type === 'delivery' ? 'ot_delivery' : 'ot_dinein'); }
function orderTypeOf(o) { return (o && o.order_type) || 'dine_in'; }
function isExt(o) { return orderTypeOf(o) !== 'dine_in'; }
function orderLabel(o) {
    if (!o) return '?';
    if (!isExt(o)) return t('table') + ' ' + getTableLabel(o.table_id);
    return otName(o.order_type) + ' #' + (o.order_no || '?');
}
function otRates(type) {
    if (!type || type === 'dine_in') return { svc: serviceFeePercent, vat: vatPercent };
    const c = otConfig(type), num = v => (typeof v === 'number' && isFinite(v)) ? v : null;
    return { svc: num(c.service) ?? serviceFeePercent, vat: num(c.vat) ?? vatPercent };
}
// إجمالي أوردر لسه ما اتدفعش (السيرفر بيحسب الرقم النهائي وقت الدفع بنفس المعادلة)
function calcTotals(o) {
    const type = orderTypeOf(o), r = otRates(type);
    const sub = Number(o.subtotal || o.total || 0);
    const svc = sub * r.svc / 100, vat = (sub + svc) * r.vat / 100;
    const fee = type === 'delivery' ? Number(o.delivery_fee || 0) : 0;
    return { sub, svc, vat, fee, total: sub + svc + vat + fee, r };
}
const _row = (label, val, strong) => `<div style="display:flex;justify-content:space-between;padding:${strong ? '6px 0 0 0' : '3px 0'};${strong ? 'border-top:2px solid var(--border);font-weight:700;font-size:16px;color:var(--text-primary);' : 'font-size:13px;color:var(--text-secondary);'}"><span>${label}</span><span${strong ? ' style="color:var(--primary-dark);"' : ''}>${money(val)}</span></div>`;

async function loadDeliveryRefs() {
    if (!supabaseClient || !business) return;
    try {
        const [z, d] = await Promise.all([
            supabaseClient.from('delivery_zones').select('*').eq('business_id', business.id).order('sort_order').order('name'),
            supabaseClient.from('delivery_drivers').select('*').eq('business_id', business.id).order('name')
        ]);
        if (!z.error) deliveryZones = z.data || [];
        if (!d.error) deliveryDrivers = d.data || [];
    } catch (e) { /* الجداول لسه متعملتش: نفضل بقوايم فاضية */ }
}

function extErrMsg(e) {
    const m = String((e && e.message) || '');
    const map = { type_disabled: 'ot_e_disabled', bad_customer: 'ot_err_fields', bad_zone: 'ot_e_zone', bad_driver: 'ot_e_driver', busy: 'ot_e_busy',
        item_unavailable: 'ot_e_item', forbidden: 'error_permission', rate_limited: 'ot_e_rate', no_driver: 'ot_e_nodriver', not_dispatched: 'ot_e_notdisp', driver_account_off: 'ot_e_acct', float_off: 'ot_e_floatoff', bad_amount: 'ot_e_amount', use_deliver_order: 'ot_e_usedeliver', bad_order: 'ot_e_bad_order', already_dispatched: 'ot_e_dispatched' };
    for (const k in map) if (m.includes(k)) return t(map[k]);
    return t('error_general');
}

// ---------- قايمة الأوردرات الخارجية فوق الطاولات ----------
function extStatusBadge(o) {
    const st = orderStatus[o.id] || o.status;
    if (orderTypeOf(o) === 'delivery' && st === 'ready' && o.dispatched_at) return `<span class="badge badge-info">${t('ot_on_way')}</span>`;
    const cls = { pending: 'badge-warning', preparing: 'badge-info', ready: 'badge-ready-table' }[st] || 'badge-warning';
    const lbl = { pending: t('pending'), preparing: t('preparing'), ready: t('ready_to_serve') }[st] || st;
    return `<span class="badge ${cls}">${escapeHtml(lbl)}</span>`;
}
function renderExtOrders() {
    const grid = document.getElementById('tablesGrid');
    if (!grid) return;
    let bar = document.getElementById('extOrdersBar');
    if (!bar) { bar = document.createElement('div'); bar.id = 'extOrdersBar'; grid.parentNode.insertBefore(bar, grid); }
    const types = ['takeaway', 'delivery'].filter(otEnabled);
    const list = Object.values(orders).filter(o => isExt(o) && !['paid', 'cancelled', 'completed'].includes(o.status))
        .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    if (!types.length && !list.length) { bar.innerHTML = ''; return; }
    const canCreate = hasPermission('create_orders');
    const custodyBtn = (otEnabled('delivery') && hasPermission('delivery_cash')) ? `<button class="btn btn-ghost btn-sm" onclick="openDriverCash()"><i class="fa-solid fa-sack-dollar"></i> ${t('ot_custody')}</button>` : '';
    const btns = (canCreate || custodyBtn) ? `<div class="ext-actions">${canCreate ? types.map(ty => `<button class="btn btn-outline btn-sm" onclick="openExtOrderNew('${ty}')"><i class="fa-solid ${OT_ICON[ty]}"></i> ${t('ot_new')} ${otName(ty)}</button>`).join('') : ''}${custodyBtn}</div>` : '';
    const cards = list.map(o => {
        const c = calcTotals(o), ty = orderTypeOf(o);
        const sub = [o.customer_name, ty === 'delivery' ? o.zone_name : null, ty === 'delivery' && o.driver_name ? '🛵 ' + o.driver_name : null].filter(Boolean).map(escapeHtml).join(' · ');
        return `<div class="ext-card" onclick="openExtOrderSheet('${safeId(o.id)}')">
            <div class="ext-top"><span class="ext-type"><i class="fa-solid ${OT_ICON[ty] || 'fa-bag-shopping'}"></i> ${escapeHtml(orderLabel(o))}</span>${extStatusBadge(o)}</div>
            ${sub ? `<div class="ext-sub">${sub}</div>` : ''}
            <div class="ext-total">${money(c.total)}</div></div>`;
    }).join('');
    bar.innerHTML = `<div class="section-title">${t('ot_external')}</div>${btns}<div class="ext-list">${cards || `<div class="empty" style="padding:10px;">${t('ot_none')}</div>`}</div>`;
}

// ---------- أوردر خارجي جديد ----------
function openExtOrderNew(type) {
    if (!hasPermission('create_orders')) { showToast(t('error_permission'), 'error'); return; }
    if (!otEnabled(type)) return;
    if (!requireOnline()) return;
    _extDraft = { type };
    window._activeTableId = null;
    const isDel = type === 'delivery';
    const zones = deliveryZones.filter(z => z.is_active), drivers = deliveryDrivers.filter(d => d.is_active);
    document.getElementById('tableSheetTitle').textContent = t('ot_new') + ' ' + otName(type);
    document.getElementById('tableSheetBody').innerHTML = `
        <div class="section-title">${t('ot_customer')}</div>
        <div class="field"><label>${t('ot_cust_name')}${isDel ? ' *' : ''}</label><input id="extName" maxlength="60" autocomplete="off"></div>
        <div class="field"><label>${t('ot_cust_phone')}${isDel ? ' *' : ''}</label><input id="extPhone" type="tel" inputmode="tel" maxlength="20" dir="ltr" autocomplete="off"></div>
        ${isDel ? `
        <div class="field"><label>${t('ot_zone')} *</label><select id="extZone" onchange="updateExtTotals()"><option value="">${t('ot_choose_zone')}</option>${zones.map(z => `<option value="${safeId(z.id)}">${escapeHtml(z.name)} — ${money(z.fee)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('ot_address')} *</label><input id="extAddress" maxlength="200" autocomplete="off"></div>
        <div class="field"><label>${t('ot_driver')}</label><select id="extDriver"><option value="">${t('ot_no_driver_yet')}</option>${drivers.map(d => `<option value="${safeId(d.id)}">${escapeHtml(d.name)}</option>`).join('')}</select></div>` : ''}
        <div class="section-title">${t('menu')}</div>
        <div class="menu-quick-add" id="menuItemsForTable">${menuItems.length === 0 ? '<div class="empty" style="padding:10px;">' + t('no_items') + '</div>' : ''}</div>
        <div id="tableOrderItems"></div>
        <div id="extTotals" style="background:var(--bg-input);border-radius:var(--radius-sm);padding:10px 14px;margin:8px 0;"></div>
        <div style="display:flex;gap:8px;margin-top:12px;">
            <button class="btn btn-primary" style="flex:1;" id="extCreateBtn" onclick="createExtOrder()"><i class="fa-solid fa-check"></i> ${t('confirm_order')}</button>
            <button class="btn btn-ghost" style="flex:1;" onclick="closeSheet('tableOverlay')">${t('cancel')}</button>
        </div>
        <div class="error-text" id="tableSheetError"></div>`;
    const box = document.getElementById('menuItemsForTable');
    menuItems.forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline btn-sm';
        btn.textContent = item.name + ' ' + money(item.price);
        if (item.is_available === false) { btn.disabled = true; btn.style.opacity = '0.5'; btn.textContent += ' — ' + t('ot_unavailable'); }
        btn.onclick = () => addItemToOrder(item);
        box.appendChild(btn);
    });
    _orderItems = [];
    renderTableOrderItems();
    openSheet('tableOverlay');
}
function updateExtTotals() {
    const el = document.getElementById('extTotals');
    if (!el || !_extDraft) return;
    const type = _extDraft.type, r = otRates(type);
    const sub = _orderItems.reduce((s, i) => s + i.total, 0), svc = sub * r.svc / 100, vat = (sub + svc) * r.vat / 100;
    let fee = 0;
    if (type === 'delivery') { const z = deliveryZones.find(x => x.id === (document.getElementById('extZone') || {}).value); fee = z ? Number(z.fee) : 0; }
    el.innerHTML = _row(t('subtotal'), sub) + _row(`${t('service_fee')} (${r.svc}%)`, svc) + _row(`${t('vat')} (${r.vat}%)`, vat)
        + (type === 'delivery' ? _row(t('ot_delivery_fee'), fee) : '') + _row(t('total'), sub + svc + vat + fee, true);
}
async function createExtOrder() {
    const d = _extDraft; if (!d) return;
    const err = document.getElementById('tableSheetError'); err.textContent = '';
    if (_orderItems.length === 0) { err.textContent = t('error_no_items'); return; }
    if (!requireOnline()) return;
    const v = id => ((document.getElementById(id) || {}).value || '').trim();
    const cust = { name: v('extName'), phone: v('extPhone') };
    if (d.type === 'delivery') {
        cust.address = v('extAddress'); cust.zone = v('extZone');
        if (!cust.name || cust.phone.replace(/\D/g, '').length < 7 || !cust.address || !cust.zone) { err.textContent = t('ot_err_fields'); return; }
    }
    const btn = document.getElementById('extCreateBtn'); if (btn) btn.disabled = true;
    try {
        const id = await rpc('staff_create_order_x', {
            p_type: d.type, p_cust: cust, p_driver: v('extDriver') || null,
            p_id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : null,
            p_items: _orderItems.map(i => ({ id: i.menu_item_id, quantity: i.quantity, note: sanitizeNote(i.note) }))
        });
        orderStatus[id] = 'pending'; _orderItems = []; _extDraft = null;
        closeSheet('tableOverlay');
        showToast(t('order_created'), 'success');
        await loadActiveOrders();
        renderTables(); renderKitchenOrders(); renderDashboard();
    } catch (e) { err.textContent = extErrMsg(e); if (btn) btn.disabled = false; }
}

// ---------- تفاصيل أوردر خارجي ----------
function openExtOrderSheet(orderId) {
    const o = orders[orderId] || Object.values(orders).find(x => x.id === orderId);
    if (!o) return;
    _extDraft = null; window._activeTableId = null;
    const type = orderTypeOf(o), status = orderStatus[o.id] || o.status || 'pending';
    const isReady = status === 'ready', isPaid = status === 'paid', isDel = type === 'delivery', dispatched = !!o.dispatched_at;
    const c = calcTotals(o), oid = safeId(o.id);
    const isCashier = currentUser?.role === 'cashier' || currentUser?.type === 'owner' || hasPermission('payment');
    const canOps = isCashier || hasPermission('create_orders') || currentUser?.role === 'admin';

    let btns = '';
    if (!isPaid && hasPermission('create_orders')) btns += `<button class="btn btn-outline" style="flex:1;" onclick="openAddItemsSheet('${oid}', null)"><i class="fa-solid fa-plus"></i> ${t('ot_add_items')}</button>`;
    if (status === 'pending') {
        btns += (currentUser?.role === 'chef' || currentUser?.type === 'owner' || hasPermission('orders'))
            ? `<button class="btn btn-primary" style="flex:1;" onclick="startPreparing('${oid}')"><i class="fa-solid fa-utensils"></i> ${t('start_preparing')}</button>`
            : `<button class="btn btn-ghost" style="flex:1;" disabled><i class="fa-solid fa-clock"></i> ${t('pending')}</button>`;
    }
    if (isDel && isReady && !dispatched && canOps) {
        btns += o.driver_id
            ? `<button class="btn btn-success" style="flex:1;" onclick="dispatchUI('${oid}')"><i class="fa-solid fa-motorcycle"></i> ${t('ot_dispatch')}</button>`
            : `<button class="btn btn-ghost" style="flex:1;" disabled><i class="fa-solid fa-motorcycle"></i> ${t('ot_pick_driver_first')}</button>`;
    }
    if (isReady && !isPaid && isCashier) {
        if (hasPermission('print_receipt')) btns += `<button class="btn btn-success" style="flex:1;" onclick="printReceipt('${oid}')"><i class="fa-solid fa-print"></i> ${t('print_receipt')}</button>`;
        if (!isDel) btns += `<button class="btn btn-primary" style="flex:1;" onclick="showPaymentSheet('${oid}')"><i class="fa-solid fa-credit-card"></i> ${t('payment')}</button>`;
    }
    if (isDel && isReady && dispatched && !isPaid && isCashier) btns += `<button class="btn btn-primary" style="flex:1;" onclick="showDeliveryPaymentSheet('${oid}')"><i class="fa-solid fa-circle-check"></i> ${t('ot_delivered')}</button>`;
    const statusBadge = extStatusBadge(o);
    const phone = String(o.customer_phone || '').replace(/[^0-9+]/g, '');
    const info = (o.customer_name || phone || o.delivery_address) ? `<div style="background:var(--bg-input);border-radius:var(--radius-sm);padding:10px 14px;margin:8px 0;font-size:14px;line-height:1.8;">
        ${o.customer_name ? `<div><i class="fa-solid fa-user"></i> ${escapeHtml(o.customer_name)}</div>` : ''}
        ${phone ? `<div dir="ltr" style="text-align:right;"><i class="fa-solid fa-phone"></i> <a href="tel:${phone}" style="color:inherit;">${escapeHtml(phone)}</a></div>` : ''}
        ${isDel && o.zone_name ? `<div><i class="fa-solid fa-location-dot"></i> ${escapeHtml(o.zone_name)}</div>` : ''}
        ${isDel && o.delivery_address ? `<div style="color:var(--text-secondary);">${escapeHtml(o.delivery_address)}</div>` : ''}</div>` : '';
    const driverBox = isDel ? (!isPaid && !dispatched && canOps ? `<div class="field" style="margin:8px 0;"><label>${t('ot_driver')}</label>
        <div style="display:flex;gap:8px;"><select id="extAssignDriver" style="flex:1;"><option value="">${t('ot_no_driver_yet')}</option>${deliveryDrivers.filter(d => d.is_active || d.id === o.driver_id).map(d => `<option value="${safeId(d.id)}" ${d.id === o.driver_id ? 'selected' : ''}>${escapeHtml(d.name)}</option>`).join('')}</select>
        <button class="btn btn-outline btn-sm" onclick="assignDriverUI('${oid}')">${t('ot_assign')}</button></div></div>`
        : (o.driver_name ? `<div style="margin:8px 0;font-size:14px;"><i class="fa-solid fa-motorcycle"></i> ${t('ot_driver')}: <b>${escapeHtml(o.driver_name)}</b></div>` : '')) : '';

    document.getElementById('tableSheetTitle').textContent = orderLabel(o);
    document.getElementById('tableSheetBody').innerHTML = `
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <span class="badge badge-gold"><i class="fa-solid ${OT_ICON[type]}"></i> ${escapeHtml(orderLabel(o))}</span>${statusBadge}
        </div>
        ${info}${driverBox}
        <div id="orderItemsList"><div class="empty" style="padding:10px;">${t('loading')}</div></div>
        <div style="background:var(--bg-input);border-radius:var(--radius-sm);padding:10px 14px;margin:8px 0;">
            ${_row(t('subtotal'), c.sub)}${_row(`${t('service_fee')} (${c.r.svc}%)`, c.svc)}${_row(`${t('vat')} (${c.r.vat}%)`, c.vat)}
            ${isDel ? _row(t('ot_delivery_fee'), c.fee) : ''}${_row(t('total'), c.total, true)}
        </div>
        <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">${btns}<button class="btn btn-ghost" style="flex:1;" onclick="closeSheet('tableOverlay')">${t('back')}</button></div>
        <div class="error-text" id="tableSheetError"></div>`;
    loadOrderItems(o.id);
    openSheet('tableOverlay');
}
async function assignDriverUI(orderId) {
    const sel = document.getElementById('extAssignDriver'), err = document.getElementById('tableSheetError');
    try {
        await rpc('assign_driver', { p_order: orderId, p_driver: sel && sel.value ? sel.value : null });
        await loadActiveOrders(); renderTables();
        showToast(t('ot_driver_saved'), 'success'); openExtOrderSheet(orderId);
    } catch (e) { if (err) err.textContent = extErrMsg(e); }
}
async function dispatchUI(orderId) {
    const err = document.getElementById('tableSheetError');
    try {
        await rpc('dispatch_delivery', { p_order: orderId });
        await loadActiveOrders(); renderTables();
        showToast(t('ot_dispatched'), 'success'); openExtOrderSheet(orderId);
    } catch (e) { if (err) err.textContent = extErrMsg(e); }
}

// ---------- الإعدادات: أنواع الطلب + مناطق التوصيل + السواقين ----------
function otSettingsHtml() {
    const blk = (type, p) => {
        const c = otConfig(type), v = x => (typeof x === 'number' ? x : '');
        return `<div class="section-title"><i class="fa-solid ${OT_ICON[type]}"></i> ${otName(type)}</div>
            <label class="ot-check"><input type="checkbox" id="ot${p}Enabled" ${c.enabled ? 'checked' : ''}> <span>${t('ot_enable')}</span></label>
            <label class="ot-check"><input type="checkbox" id="ot${p}Online" ${c.online ? 'checked' : ''}> <span>${t('ot_online')}</span></label>
            <div class="ot-rates">
                <div class="field"><label>${t('service_fee')} %</label><input type="number" inputmode="decimal" min="0" max="100" step="0.5" id="ot${p}Svc" value="${v(c.service)}" placeholder="${serviceFeePercent}"></div>
                <div class="field"><label>${t('vat')} %</label><input type="number" inputmode="decimal" min="0" max="100" step="0.5" id="ot${p}Vat" value="${v(c.vat)}" placeholder="${vatPercent}"></div>
            </div>`;
    };
    const dc = otConfig('delivery');
    const opt = (id, on, label, infoKey) => `<div class="ot-opt"><label class="ot-check"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}> <span>${label}</span></label>
        <button type="button" class="info-btn" aria-label="info" onclick="toggleOtInfo('${infoKey}')">i</button></div>
        <div class="ot-info" id="otInfo_${infoKey}" hidden>${t('ot_info_' + infoKey)}</div>`;
    const dlOpts = `<div class="section-title" style="margin-top:10px;"><i class="fa-solid fa-sack-dollar"></i> ${t('ot_cash_opts')}</div>
        ${opt('otDlFloat', dc.float, t('ot_opt_float'), 'float')}
        ${opt('otDlAcct', dc.driver_account, t('ot_opt_acct'), 'acct')}
        ${opt('otDlSettleW', dc.settle_wardiya, t('ot_opt_settle'), 'settle')}`;
    return `${blk('takeaway', 'Tk')}${blk('delivery', 'Dl')}${dlOpts}
        <div class="hint-text" style="font-size:12px;color:var(--text-muted);margin:6px 0;">${t('ot_rates_hint')}</div>
        <button class="btn btn-primary btn-sm btn-block" onclick="saveOrderTypes()"><i class="fa-solid fa-check"></i> ${t('ot_save')}</button>
        <div class="section-title" style="margin-top:16px;"><i class="fa-solid fa-location-dot"></i> ${t('ot_zones')}</div>
        <button class="btn btn-primary btn-sm" onclick="openZoneSheet()"><i class="fa-solid fa-plus"></i> ${t('add')}</button>
        <div class="panel" id="otZonesList"></div>
        <div class="section-title" style="margin-top:16px;"><i class="fa-solid fa-motorcycle"></i> ${t('ot_drivers')}</div>
        <button class="btn btn-primary btn-sm" onclick="openDriverSheet()"><i class="fa-solid fa-plus"></i> ${t('add')}</button>
        <div class="panel" id="otDriversList"></div>`;
}
function renderOtLists() {
    const z = document.getElementById('otZonesList'), d = document.getElementById('otDriversList');
    if (z) z.innerHTML = deliveryZones.length ? deliveryZones.map(x => `<div class="list-row" style="cursor:pointer;" onclick="openZoneSheet('${safeId(x.id)}')">
        <div class="row-title">${escapeHtml(x.name)} ${x.is_active ? '' : `<span class="badge badge-inactive">${t('ot_inactive')}</span>`}</div><div class="row-value mono">${money(x.fee)}</div></div>`).join('')
        : `<div class="empty" style="padding:10px;">${t('ot_no_zones')}</div>`;
    if (d) d.innerHTML = deliveryDrivers.length ? deliveryDrivers.map(x => `<div class="list-row" style="cursor:pointer;" onclick="openDriverSheet('${safeId(x.id)}')">
        <div class="row-title">${escapeHtml(x.name)} ${x.is_active ? '' : `<span class="badge badge-inactive">${t('ot_inactive')}</span>`}</div><div class="row-value mono" dir="ltr">${escapeHtml(x.phone || '')}</div></div>`).join('')
        : `<div class="empty" style="padding:10px;">${t('ot_no_drivers')}</div>`;
}
async function saveOrderTypes() {
    if (!requireOnline()) return;
    const num = id => { const s = document.getElementById(id).value.trim(); if (s === '') return null; const n = Number(s); return isFinite(n) ? n : NaN; };
    const cfg = {};
    for (const [type, p] of [['takeaway', 'Tk'], ['delivery', 'Dl']]) {
        const svc = num('ot' + p + 'Svc'), vat = num('ot' + p + 'Vat');
        if ([svc, vat].some(x => x !== null && (isNaN(x) || x < 0 || x > 100))) { showToast(t('ot_err_rate'), 'error'); return; }
        cfg[type] = { enabled: document.getElementById('ot' + p + 'Enabled').checked, online: document.getElementById('ot' + p + 'Online').checked, service: svc, vat: vat };
        if (type === 'delivery') Object.assign(cfg[type], { float: document.getElementById('otDlFloat').checked, driver_account: document.getElementById('otDlAcct').checked, settle_wardiya: document.getElementById('otDlSettleW').checked });
    }
    try {
        business.order_types = await rpc('save_order_types', { p_cfg: cfg });
        showToast(t('ot_saved'), 'success');
        renderTables(); renderSettings();
    } catch (e) { showToast(extErrMsg(e), 'error'); }
}
let _zoneEditId = null, _driverEditId = null;
function openZoneSheet(id) {
    _zoneEditId = id || null;
    const z = deliveryZones.find(x => x.id === id) || {};
    document.getElementById('zoneName').value = z.name || '';
    document.getElementById('zoneFee').value = z.fee ?? '';
    document.getElementById('zoneActive').checked = z.is_active !== false;
    document.getElementById('zoneDeleteBtn').style.display = id ? 'block' : 'none';
    document.getElementById('zoneError').textContent = '';
    openSheet('zoneOverlay');
}
async function saveZone() {
    if (!requireOnline()) return;
    const err = document.getElementById('zoneError'), name = document.getElementById('zoneName').value.trim().slice(0, 60);
    const fee = Number(document.getElementById('zoneFee').value);
    if (!name || !isFinite(fee) || fee < 0 || fee > 100000 || document.getElementById('zoneFee').value === '') { err.textContent = t('ot_err_zone'); return; }
    const row = { name, fee, is_active: document.getElementById('zoneActive').checked };
    const q = _zoneEditId ? supabaseClient.from('delivery_zones').update(row).eq('id', _zoneEditId) : supabaseClient.from('delivery_zones').insert({ ...row, business_id: business.id });
    const { error } = await q;
    if (error) { err.textContent = t('error_general'); return; }
    closeSheet('zoneOverlay'); await loadDeliveryRefs(); renderOtLists();
}
async function deleteZone() {
    if (!_zoneEditId || !requireOnline() || !confirm(t('ot_confirm_delete'))) return;
    const { error } = await supabaseClient.from('delivery_zones').delete().eq('id', _zoneEditId);
    if (error) { document.getElementById('zoneError').textContent = t('error_general'); return; }
    closeSheet('zoneOverlay'); await loadDeliveryRefs(); renderOtLists();
}
function openDriverSheet(id) {
    _driverEditId = id || null;
    const d = deliveryDrivers.find(x => x.id === id) || {};
    document.getElementById('driverName').value = d.name || '';
    document.getElementById('driverPhone').value = d.phone || '';
    document.getElementById('driverActive').checked = d.is_active !== false;
    document.getElementById('driverDeleteBtn').style.display = id ? 'block' : 'none';
    document.getElementById('driverError').textContent = '';
    openSheet('driverOverlay');
}
async function saveDriver() {
    if (!requireOnline()) return;
    const err = document.getElementById('driverError'), name = document.getElementById('driverName').value.trim().slice(0, 60);
    const phone = document.getElementById('driverPhone').value.replace(/[^0-9+]/g, '').slice(0, 20);
    if (!name) { err.textContent = t('ot_err_driver'); return; }
    const row = { name, phone: phone || null, is_active: document.getElementById('driverActive').checked };
    const q = _driverEditId ? supabaseClient.from('delivery_drivers').update(row).eq('id', _driverEditId) : supabaseClient.from('delivery_drivers').insert({ ...row, business_id: business.id });
    const { error } = await q;
    if (error) { err.textContent = t('error_general'); return; }
    closeSheet('driverOverlay'); await loadDeliveryRefs(); renderOtLists();
}
async function deleteDriver() {
    if (!_driverEditId || !requireOnline() || !confirm(t('ot_confirm_delete'))) return;
    const { error } = await supabaseClient.from('delivery_drivers').delete().eq('id', _driverEditId);
    if (error) { document.getElementById('driverError').textContent = t('error_general'); return; }
    closeSheet('driverOverlay'); await loadDeliveryRefs(); renderOtLists();
}

// ---------- تقسيم الشيفت (صالة / تيك أواي / ديليفري) ----------
function breakdownHtml(b) {
    if (!b || !b.types) return '';
    const types = ['dine_in', 'takeaway', 'delivery'].filter(k => b.types[k] || (k !== 'dine_in' && otEnabled(k)));
    if (!types.length) return '';
    const row = (l, v, strong) => `<div class="list-row"><div class="row-title"${strong ? ' style="font-weight:800;"' : ''}>${l}</div><div class="row-value mono"${strong ? ' style="font-weight:800;"' : ''}>${v}</div></div>`;
    const cards = types.map(k => {
        const x = b.types[k] || {};
        return `<div class="card" style="margin-top:8px;"><div class="section-title"><i class="fa-solid ${OT_ICON[k]}"></i> ${otName(k)}</div>
            ${row(t('ot_orders_count'), Number(x.orders || 0))}${row(t('subtotal'), money(x.subtotal || 0))}${row(t('ot_taxes'), money(x.taxes || 0))}
            ${k === 'delivery' ? row(t('ot_delivery_fees'), money(x.fees || 0)) : ''}${row(t('total'), money(x.total || 0), true)}</div>`;
    }).join('');
    const drivers = (b.drivers || []).length ? `<div class="card" style="margin-top:8px;"><div class="section-title"><i class="fa-solid fa-motorcycle"></i> ${t('ot_drivers')}</div>
        ${b.drivers.map(d => row(escapeHtml(d.name) + ` <span style="color:var(--text-muted);font-weight:400;">· ${Number(d.orders)} ${t('ot_orders_short')}</span>`, money(d.total) + ` <span style="color:var(--text-muted);font-weight:400;">(${t('ot_fees_short')} ${money(d.fees)})</span>`)).join('')}</div>` : '';
    const cu = b.custody;
    let custody = '';
    if (cu && (Number(cu.confirmed_total) || Number(cu.pending_cash) || Number(cu.pending_electronic) || (cu.settlements || []).length)) {
        const pend = Number(cu.pending_cash || 0) + Number(cu.pending_electronic || 0);
        custody = `<div class="card" style="margin-top:8px;"><div class="section-title"><i class="fa-solid fa-sack-dollar"></i> ${t('ot_custody')}</div>
            ${row(t('ot_confirmed_cash'), `<span style="color:var(--success);">${money(cu.confirmed_cash || 0)}</span>`)}
            ${Number(cu.confirmed_total) !== Number(cu.confirmed_cash) ? row(t('ot_confirmed_elec'), money(Number(cu.confirmed_total || 0) - Number(cu.confirmed_cash || 0))) : ''}
            ${row(t('ot_diff'), `<span style="color:${Number(cu.difference) < 0 ? 'var(--danger)' : 'inherit'};">${money(cu.difference || 0)}</span>`)}
            ${pend > 0 ? `<div class="ot-warn"><i class="fa-solid fa-triangle-exclamation"></i> ${t('ot_pending_warn')} <b>${money(pend)}</b></div>` : ''}
            ${(cu.settlements || []).map(x => row(escapeHtml(x.driver) + ` <span style="color:var(--text-muted);font-weight:400;">· ${escapeHtml(x.by || '')}</span>`, `${money(Number(x.counted_cash) + Number(x.counted_electronic))} <span style="color:${Number(x.difference) < 0 ? 'var(--danger)' : 'var(--text-muted)'};font-weight:400;">(${Number(x.difference) > 0 ? '+' : ''}${money(x.difference)})</span>`)).join('')}</div>`;
    }
    return `<div class="section-title" style="margin-top:12px;">${t('ot_shift_breakdown')}</div>${cards}${drivers}${custody}`;
}

// ---------- صفحة العميل: اختيار نوع الطلب ----------
let customerTypes = {}, customerZones = [], customerOrderType = 'dine_in';
function customerRates() {
    const c = customerTypes[customerOrderType];
    if (customerOrderType === 'dine_in' || !c) return { svc: serviceFeePercent, vat: vatPercent };
    return { svc: Number(c.svc ?? serviceFeePercent), vat: Number(c.vat ?? vatPercent) };
}
function customerDeliveryFee() {
    if (customerOrderType !== 'delivery') return 0;
    const z = customerZones.find(x => x.id === (document.getElementById('custZone') || {}).value);
    return z ? Number(z.fee) : 0;
}
function renderCustomerTypes() {
    const box = document.getElementById('customerTypeBox'), seg = document.getElementById('customerTypeSeg');
    if (!box || !seg) return;
    const avail = ['dine_in'].concat(['takeaway', 'delivery'].filter(k => customerTypes[k] && customerTypes[k].online));
    if (avail.length < 2 || customerOpenOrder) { box.style.display = 'none'; if (customerOpenOrder) return; setCustomerType('dine_in'); return; }
    if (!avail.includes(customerOrderType)) customerOrderType = 'dine_in';
    box.style.display = 'block';
    seg.innerHTML = avail.map(k => `<button type="button" class="seg-btn ${k === customerOrderType ? 'active' : ''}" onclick="setCustomerType('${k}')"><i class="fa-solid ${OT_ICON[k]}"></i> ${k === 'dine_in' ? t('ot_from_table') : otName(k)}</button>`).join('');
    const zs = document.getElementById('custZone');
    if (zs) zs.innerHTML = `<option value="">${t('ot_choose_zone')}</option>` + customerZones.map(z => `<option value="${safeId(z.id)}">${escapeHtml(z.name)} — ${money(z.fee)}</option>`).join('');
    setCustomerType(customerOrderType);
}
function setCustomerType(type) {
    customerOrderType = type;
    const ext = type !== 'dine_in';
    const tb = document.getElementById('customerTableSelect'); if (tb && tb.parentNode) tb.parentNode.style.display = (ext && !customerOpenOrder) ? 'none' : '';
    const f = document.getElementById('customerExtFields'); if (f) f.style.display = (ext && !customerOpenOrder) ? 'block' : 'none';
    const df = document.getElementById('custDeliveryFields'); if (df) df.style.display = type === 'delivery' ? 'block' : 'none';
    document.querySelectorAll('#customerTypeSeg .seg-btn').forEach((b, i) => b.classList.toggle('active', b.getAttribute('onclick').includes("'" + type + "'")));
    updateCustomerCartUI();
}

// ---------- ترجمات ----------
Object.assign(translations.ar, {
    ot_title: 'التيك أواي والتوصيل', ot_takeaway: 'تيك أواي', ot_delivery: 'توصيل', ot_dinein: 'صالة', ot_external: 'طلبات التيك أواي والتوصيل',
    ot_new: 'طلب', ot_none: 'مفيش طلبات خارجية دلوقتي', ot_customer: 'بيانات العميل', ot_cust_name: 'اسم العميل', ot_cust_phone: 'رقم الموبايل',
    ot_zone: 'المنطقة', ot_choose_zone: '-- اختر المنطقة --', ot_address: 'العنوان بالتفصيل', ot_driver: 'السواق', ot_no_driver_yet: 'لسه من غير سواق',
    ot_delivery_fee: 'رسوم التوصيل', ot_add_items: 'إضافة أصناف', ot_dispatch: 'خرج للتوصيل', ot_pick_driver_first: 'اختار سواق الأول', ot_on_way: 'في الطريق',
    ot_assign: 'تعيين', ot_driver_saved: 'تم حفظ السواق', ot_dispatched: 'الأوردر خرج للتوصيل', ot_unavailable: 'غير متوفر',
    ot_enable: 'تفعيل النوع ده', ot_online: 'السماح للعميل يطلب أونلاين من صفحة المنيو', ot_rates_hint: 'سيب خانة الخدمة أو الضريبة فاضية عشان تبقى زي نسب الصالة.',
    ot_save: 'حفظ الإعدادات', ot_saved: 'تم حفظ الإعدادات', ot_zones: 'مناطق التوصيل', ot_drivers: 'سواقين التوصيل', ot_inactive: 'متوقف',
    ot_no_zones: 'لسه ما أضفتش مناطق', ot_no_drivers: 'لسه ما أضفتش سواقين', ot_zone_add: 'منطقة توصيل', ot_zone_name: 'اسم المنطقة', ot_zone_fee: 'رسوم التوصيل',
    ot_driver_add: 'سواق توصيل', ot_driver_name: 'اسم السواق', ot_driver_phone: 'رقم الموبايل', ot_active: 'شغّال', ot_delete: 'حذف', ot_confirm_delete: 'متأكد من الحذف؟',
    ot_err_rate: 'النسبة لازم تكون بين 0 و 100', ot_err_zone: 'اكتب اسم المنطقة والرسوم', ot_err_driver: 'اكتب اسم السواق',
    ot_err_fields: 'للتوصيل لازم: اسم العميل، موبايل صحيح، منطقة، وعنوان', ot_e_disabled: 'النوع ده مقفول من الإعدادات', ot_e_zone: 'المنطقة مش متاحة، اختار منطقة تانية',
    ot_e_driver: 'السواق مش متاح', ot_e_busy: 'المطبخ مشغول جداً دلوقتي، حاول بعد شوية', ot_e_item: 'في صنف بقى غير متوفر، امسحه وحاول تاني',
    ot_e_rate: 'محاولات كتير، استنى شوية وحاول تاني', ot_e_nodriver: 'اختار سواق الأول', ot_e_bad_order: 'الأوردر مش في حالة تسمح بالعملية دي', ot_e_dispatched: 'الأوردر خرج بالفعل',
    ot_shift_breakdown: 'تقسيم المبيعات حسب النوع', ot_orders_count: 'عدد الأوردرات', ot_taxes: 'الخدمة والضرايب', ot_delivery_fees: 'رسوم التوصيل',
    ot_orders_short: 'أوردر', ot_fees_short: 'رسوم', ot_from_table: 'من الطاولة', ot_c_name: 'الاسم', ot_c_phone: 'رقم الموبايل', ot_c_address: 'العنوان بالتفصيل',
    ot_cust_err: 'اكتب اسمك وموبايلك', ot_cust_err_del: 'اكتب اسمك وموبايلك واختار المنطقة واكتب العنوان', ot_type_label: 'نوع الطلب', ot_c_on_way: 'طلبك في الطريق'
});
Object.assign(translations.en, {
    ot_title: 'Takeaway & Delivery', ot_takeaway: 'Takeaway', ot_delivery: 'Delivery', ot_dinein: 'Dine-in', ot_external: 'Takeaway & delivery orders',
    ot_new: 'New', ot_none: 'No external orders right now', ot_customer: 'Customer details', ot_cust_name: 'Customer name', ot_cust_phone: 'Phone number',
    ot_zone: 'Zone', ot_choose_zone: '-- Choose zone --', ot_address: 'Full address', ot_driver: 'Driver', ot_no_driver_yet: 'No driver yet',
    ot_delivery_fee: 'Delivery fee', ot_add_items: 'Add items', ot_dispatch: 'Out for delivery', ot_pick_driver_first: 'Pick a driver first', ot_on_way: 'On the way',
    ot_assign: 'Assign', ot_driver_saved: 'Driver saved', ot_dispatched: 'Order is out for delivery', ot_unavailable: 'Unavailable',
    ot_enable: 'Enable this type', ot_online: 'Let customers order online from the menu page', ot_rates_hint: 'Leave service or VAT empty to use the dine-in rates.',
    ot_save: 'Save settings', ot_saved: 'Settings saved', ot_zones: 'Delivery zones', ot_drivers: 'Delivery drivers', ot_inactive: 'Inactive',
    ot_no_zones: 'No zones yet', ot_no_drivers: 'No drivers yet', ot_zone_add: 'Delivery zone', ot_zone_name: 'Zone name', ot_zone_fee: 'Delivery fee',
    ot_driver_add: 'Delivery driver', ot_driver_name: 'Driver name', ot_driver_phone: 'Phone number', ot_active: 'Active', ot_delete: 'Delete', ot_confirm_delete: 'Delete this?',
    ot_err_rate: 'Rate must be between 0 and 100', ot_err_zone: 'Enter a zone name and fee', ot_err_driver: 'Enter the driver name',
    ot_err_fields: 'Delivery needs: customer name, valid phone, zone and address', ot_e_disabled: 'This order type is turned off in settings', ot_e_zone: 'This zone is unavailable, pick another',
    ot_e_driver: 'This driver is unavailable', ot_e_busy: 'The kitchen is very busy right now, try again shortly', ot_e_item: 'An item became unavailable, remove it and try again',
    ot_e_rate: 'Too many attempts, wait a moment and retry', ot_e_nodriver: 'Pick a driver first', ot_e_bad_order: 'The order is not in a state that allows this', ot_e_dispatched: 'Order already dispatched',
    ot_shift_breakdown: 'Sales by order type', ot_orders_count: 'Orders', ot_taxes: 'Service & taxes', ot_delivery_fees: 'Delivery fees',
    ot_orders_short: 'orders', ot_fees_short: 'fees', ot_from_table: 'At my table', ot_c_name: 'Name', ot_c_phone: 'Phone number', ot_c_address: 'Full address',
    ot_cust_err: 'Enter your name and phone', ot_cust_err_del: 'Enter your name, phone, zone and address', ot_type_label: 'Order type', ot_c_on_way: 'Your order is on the way'
});

// ---------- ربط الدوال القديمة بالأنواع الجديدة ----------
(function () {
    const _rtoi = renderTableOrderItems;
    renderTableOrderItems = function () { _rtoi.apply(this, arguments); if (_extDraft) updateExtTotals(); };
})();

// ---------- الدفع عند التسليم («تم التوصيل») ----------
const _CASH_NAMES = ['كاش', 'نقدي', 'نقدا', 'cash'];
function isCashMethod(pm) { return !!pm && _CASH_NAMES.includes(String(pm.name || '').trim().toLowerCase()); }
let _dlv = null;   // { orderId, method, toDriver }
function showDeliveryPaymentSheet(orderId) {
    const o = Object.values(orders).find(x => x.id === orderId);
    if (!o) return;
    _dlv = { orderId, method: null, toDriver: false };
    const c = calcTotals(o), canAcct = otConfig('delivery').driver_account === true;
    document.getElementById('tableSheetBody').innerHTML = `
        <div style="text-align:center;margin:12px 0;">
            <div style="font-size:32px;font-weight:900;color:var(--primary-dark);">${money(c.total)}</div>
            <div style="font-size:13px;color:var(--text-muted);">${t('total')} · ${escapeHtml(o.driver_name || '')}</div>
        </div>
        <div class="section-title">${t('select_payment')}</div>
        <div class="payment-options" id="paymentOptions">
            ${paymentMethods.map(pm => `<div class="payment-option" onclick="selectDeliveryMethod('${safeId(pm.id)}')" data-id="${safeId(pm.id)}"><i class="fa-solid ${safeIcon(pm.icon)}"></i><span>${escapeHtml(pm.name)}</span></div>`).join('')}
        </div>
        <div id="dlvDest" style="display:none;margin-top:10px;">
            <div class="section-title">${t('ot_dest_title')}</div>
            <label class="ot-check"><input type="radio" name="dlvDest" value="shop" checked onchange="_dlv.toDriver=false;updateDlvHint()"> <span>${t('ot_dest_shop')}</span></label>
            ${canAcct ? `<label class="ot-check"><input type="radio" name="dlvDest" value="driver" onchange="_dlv.toDriver=true;updateDlvHint()"> <span>${t('ot_dest_driver')}</span></label>` : ''}
        </div>
        <div id="dlvHint" class="ot-info" style="display:none;margin-top:10px;"></div>
        <div style="display:flex;gap:8px;margin-top:12px;">
            <button class="btn btn-primary" style="flex:1;" id="confirmDlvBtn" onclick="confirmDelivery()" disabled><i class="fa-solid fa-circle-check"></i> ${t('ot_delivered')}</button>
            <button class="btn btn-ghost" style="flex:1;" onclick="openExtOrderSheet('${safeId(orderId)}')">${t('back')}</button>
        </div>
        <div class="error-text" id="paymentError"></div>`;
}
function selectDeliveryMethod(id) {
    if (!_dlv) return;
    _dlv.method = id; _dlv.toDriver = false;
    document.querySelectorAll('#paymentOptions .payment-option').forEach(el => el.classList.toggle('selected', el.dataset.id === id));
    const pm = paymentMethods.find(x => x.id === id), cash = isCashMethod(pm);
    const dest = document.getElementById('dlvDest');
    dest.style.display = (!cash && otConfig('delivery').driver_account === true) ? 'block' : 'none';
    const shop = document.querySelector('input[name="dlvDest"][value="shop"]'); if (shop) shop.checked = true;
    document.getElementById('confirmDlvBtn').disabled = false;
    updateDlvHint();
}
function updateDlvHint() {
    if (!_dlv || !_dlv.method) return;
    const pm = paymentMethods.find(x => x.id === _dlv.method), cash = isCashMethod(pm);
    const h = document.getElementById('dlvHint');
    h.style.display = 'block';
    h.textContent = (cash || _dlv.toDriver) ? t('ot_hint_driver') : t('ot_hint_shop');
}
async function confirmDelivery() {
    if (!_dlv || !_dlv.method) return;
    if (!requireOnline()) return;
    const btn = document.getElementById('confirmDlvBtn'), err = document.getElementById('paymentError');
    btn.disabled = true; err.textContent = '';
    try {
        await rpc('deliver_order', { p_order: _dlv.orderId, p_method: _dlv.method, p_to_driver: !!_dlv.toDriver });
        _dlv = null; closeSheet('tableOverlay');
        showToast(t('ot_delivered_ok'), 'success');
        await loadActiveOrders(); renderTables(); renderKitchenOrders(); renderDashboard();
    } catch (e) { err.textContent = extErrMsg(e); btn.disabled = false; }
}

// ---------- عهدة سواقين الدليفري ----------
let _dcData = null;
async function openDriverCash() {
    if (!hasPermission('delivery_cash')) { showToast(t('error_permission'), 'error'); return; }
    if (!requireOnline()) return;
    document.getElementById('tableSheetTitle').textContent = t('ot_custody');
    document.getElementById('tableSheetBody').innerHTML = `<div class="empty" style="padding:14px;">${t('loading')}</div>`;
    openSheet('tableOverlay');
    await renderDriverCash();
}
async function renderDriverCash() {
    const body = document.getElementById('tableSheetBody');
    try { _dcData = await rpc('driver_custody_list', {}); } catch (e) { body.innerHTML = `<div class="error-text">${extErrMsg(e)}</div>`; return; }
    const d = _dcData, list = d.drivers || [];
    const intro = `<div class="ot-info" style="margin-bottom:10px;">${d.settle_wardiya ? t('ot_custody_note_w') : t('ot_custody_note_d')}</div>`;
    body.innerHTML = intro + (list.length ? list.map(x => {
        const exp = Number(x.float) + Number(x.cash) + Number(x.electronic), id = safeId(x.id);
        return `<div class="card" style="margin-bottom:10px;"><div class="section-title"><i class="fa-solid fa-motorcycle"></i> ${escapeHtml(x.name)} ${x.active ? '' : `<span class="badge badge-inactive">${t('ot_inactive')}</span>`}</div>
            ${Number(x.float) > 0 || d.float ? `<div class="list-row"><div class="row-title">${t('ot_float')}</div><div class="row-value mono">${money(x.float)}</div></div>` : ''}
            <div class="list-row"><div class="row-title">${t('ot_cash_collected')} <span style="color:var(--text-muted);">· ${Number(x.orders)} ${t('ot_orders_short')}</span></div><div class="row-value mono">${money(x.cash)}</div></div>
            ${Number(x.electronic) > 0 ? `<div class="list-row"><div class="row-title">${t('ot_elec_on_driver')}</div><div class="row-value mono">${money(x.electronic)}</div></div>` : ''}
            <div class="list-row"><div class="row-title" style="font-weight:800;">${t('ot_expected')}</div><div class="row-value mono" style="font-weight:800;color:var(--primary-dark);">${money(exp)}</div></div>
            <div style="display:flex;gap:8px;margin-top:8px;">
                ${d.float && x.active ? `<button class="btn btn-outline btn-sm" style="flex:1;" onclick="dcForm('${id}','float')"><i class="fa-solid fa-coins"></i> ${t('ot_give_float')}</button>` : ''}
                <button class="btn btn-primary btn-sm" style="flex:1;" onclick="dcForm('${id}','settle')"><i class="fa-solid fa-calculator"></i> ${t('ot_count_confirm')}</button>
            </div><div id="dcForm_${id}"></div></div>`;
    }).join('') : `<div class="empty" style="padding:14px;">${t('ot_no_drivers')}</div>`) +
        `<button class="btn btn-ghost btn-block" style="margin-top:8px;" onclick="closeSheet('tableOverlay')">${t('back')}</button>`;
}
function dcForm(id, mode) {
    const x = (_dcData.drivers || []).find(v => v.id === id); if (!x) return;
    const box = document.getElementById('dcForm_' + id);
    if (box.dataset.mode === mode) { box.innerHTML = ''; box.dataset.mode = ''; return; }
    box.dataset.mode = mode;
    if (mode === 'float') {
        box.innerHTML = `<div class="field" style="margin-top:8px;"><label>${t('ot_float_amount')}</label><input type="number" inputmode="decimal" min="0" step="0.5" id="dcFloat_${id}"></div>
            <button class="btn btn-primary btn-sm btn-block" onclick="dcGiveFloat('${id}')">${t('ot_give_float')}</button><div class="error-text" id="dcErr_${id}"></div>`;
    } else {
        const expC = Number(x.float) + Number(x.cash), expE = Number(x.electronic);
        box.innerHTML = `<div style="margin-top:8px;">
            <div class="field"><label>${t('ot_counted_cash')} (${t('ot_expected')}: ${money(expC)})</label><input type="number" inputmode="decimal" min="0" step="0.5" id="dcCash_${id}" value="${expC}"></div>
            ${expE > 0 ? `<div class="field"><label>${t('ot_counted_elec')} (${t('ot_expected')}: ${money(expE)})</label><input type="number" inputmode="decimal" min="0" step="0.5" id="dcElec_${id}" value="${expE}"></div>` : ''}
            <div class="field"><label>${t('ot_notes')}</label><input maxlength="200" id="dcNotes_${id}"></div>
            <button class="btn btn-primary btn-sm btn-block" onclick="dcSettle('${id}')"><i class="fa-solid fa-check"></i> ${t('ot_count_confirm')}</button><div class="error-text" id="dcErr_${id}"></div></div>`;
    }
}
async function dcGiveFloat(id) {
    const err = document.getElementById('dcErr_' + id), v = Number(document.getElementById('dcFloat_' + id).value);
    if (!isFinite(v) || v <= 0) { err.textContent = t('ot_e_amount'); return; }
    try { await rpc('driver_give_float', { p_driver: id, p_amount: v }); showToast(t('ot_float_ok'), 'success'); await renderDriverCash(); }
    catch (e) { err.textContent = extErrMsg(e); }
}
async function dcSettle(id) {
    const err = document.getElementById('dcErr_' + id), num = k => { const el = document.getElementById(k + '_' + id); return el ? Number(el.value) : 0; };
    const cash = num('dcCash'), elec = num('dcElec');
    if (!isFinite(cash) || cash < 0 || !isFinite(elec) || elec < 0) { err.textContent = t('ot_e_amount'); return; }
    if (!confirm(t('ot_confirm_count'))) return;
    try {
        const r = await rpc('driver_settle', { p_driver: id, p_cash: cash, p_electronic: elec, p_notes: ((document.getElementById('dcNotes_' + id) || {}).value || '').trim() || null });
        const diff = Number(r.difference || 0);
        showToast(diff === 0 ? t('ot_count_ok') : (t('ot_count_diff') + ' ' + (diff > 0 ? '+' : '') + money(diff)), diff === 0 ? 'success' : 'warning');
        await renderDriverCash();
    } catch (e) { err.textContent = extErrMsg(e); }
}
function toggleOtInfo(k) { const el = document.getElementById('otInfo_' + k); if (el) el.hidden = !el.hidden; }

Object.assign(translations.ar, {
    ot_delivered: 'تم التوصيل', ot_delivered_ok: 'تم تسجيل التوصيل والدفع', ot_dest_title: 'الفلوس اتحوّلت على حساب مين؟', ot_dest_shop: 'حساب المحل (عهدة الكاشير)', ot_dest_driver: 'حساب السواق (عهدة السواق)',
    ot_hint_driver: 'المبلغ ده هيتسجل في عهدة السواق ويتجرد آخر اليوم.', ot_hint_shop: 'المبلغ ده دخل حساب المحل، ومش هيتسجل في عهدة السواق.',
    ot_custody: 'عهدة السواقين', ot_float: 'فكّة البداية', ot_cash_collected: 'كاش اتحصّل', ot_elec_on_driver: 'دفع إلكتروني على حساب السواق', ot_expected: 'المتوقع',
    ot_give_float: 'إعطاء فكّة', ot_float_amount: 'مبلغ الفكّة', ot_float_ok: 'تم تسجيل الفكّة', ot_count_confirm: 'جرد وتأكيد', ot_counted_cash: 'الكاش اللي اتسلّم', ot_counted_elec: 'الإلكتروني اللي اتحوّل للمحل',
    ot_notes: 'ملاحظات (اختياري)', ot_confirm_count: 'تأكيد الجرد؟ مش هتقدر تعدّله بعد كده.', ot_count_ok: 'الجرد مظبوط وتم التأكيد', ot_count_diff: 'تم التأكيد، الفرق:',
    ot_custody_note_w: 'لما تأكّد الجرد: الكاش بيتضاف على إجمالي تقفيل اليوم وعلى الكاش المتوقع في ورديتك، والفكّة اللي اتدّت من الدرج بتتخصم من وردية اللي ادّاها.',
    ot_custody_note_d: 'لما تأكّد الجرد: الكاش بيتضاف على إجمالي تقفيل اليوم بس، من غير ما يدخل في كاش أي وردية.',
    ot_confirmed_cash: 'كاش الدليفري المؤكد', ot_confirmed_elec: 'إلكتروني مؤكد', ot_diff: 'فرق الجرد', ot_pending_warn: 'عهدة سواقين لسه ما اتجردتش:',
    ot_cash_opts: 'عهدة كاش الدليفري', ot_opt_float: 'السواق بياخد فكّة من الدرج', ot_opt_acct: 'السماح بالدفع الإلكتروني على حساب السواق', ot_opt_settle: 'كاش العهدة بعد الجرد يدخل وردية اللي أكّد الجرد',
    ot_info_float: 'لو مفعّل: تقدر تدّي السواق مبلغ فكّة قبل ما يخرج (من شاشة «عهدة السواقين»). الفكّة بتتحسب على السواق وتتجرد معاه آخر اليوم مع كاش الأوردرات، وبتترجع معاه في الجرد. لو مقفول: عهدة السواق هي فلوس الأوردرات اللي وصّلها بس.',
    ot_info_acct: 'مثال: العميل بيدفع إنستا باي. لو الخيار مقفول: الكاشير بيحدد إن الفلوس دخلت حساب المحل بس (وتبقى زي أي دفع إلكتروني عند الكاشير). لو مفعّل: بيقدر يختار «حساب السواق»، فالمبلغ بيتسجل في عهدة السواق، والسواق لازم يسلّمه (كاش أو تحويل للمحل) وقت الجرد. الكاش دايماً في عهدة السواق في الحالتين.',
    ot_info_settle: 'الفرق بين الخيارين: ● مفعّل: الكاش اللي السواق سلّمه بيتضاف لكاش وردية اللي أكّد الجرد (لازم يكون فعلاً في درجه ويتعدّ في آخر ورديته)، والفكّة اللي اتدّت من الدرج بتتخصم من وردية اللي ادّاها. اختاره لو الكاشير هو اللي بيستلم الفلوس في درجه. ● مقفول: الكاش بيدخل على إجمالي تقفيل اليوم بس، من غير ما يأثر على كاش أي وردية. اختاره لو الفلوس بتروح للأونر أو المدير أو خزنة مش في درج الكاشير، عشان ما يظهرش عجز أو زيادة في جرد الكاشير.',
    ot_e_notdisp: 'لازم الأوردر يكون خرج للتوصيل الأول', ot_e_acct: 'الدفع على حساب السواق مش مسموح من الإعدادات', ot_e_floatoff: 'الفكّة مقفولة من الإعدادات', ot_e_amount: 'اكتب مبلغ صحيح', ot_e_usedeliver: 'الأوردر ده بيتقفل بزرار «تم التوصيل»'
});
Object.assign(translations.en, {
    ot_delivered: 'Delivered', ot_delivered_ok: 'Delivery and payment recorded', ot_dest_title: 'Which account received the money?', ot_dest_shop: 'Shop account (cashier custody)', ot_dest_driver: 'Driver account (driver custody)',
    ot_hint_driver: 'This amount goes into the driver custody and is counted at the end of the day.', ot_hint_shop: 'This amount went to the shop account and is not part of the driver custody.',
    ot_custody: 'Driver custody', ot_float: 'Starting float', ot_cash_collected: 'Cash collected', ot_elec_on_driver: 'Electronic on driver account', ot_expected: 'Expected',
    ot_give_float: 'Give float', ot_float_amount: 'Float amount', ot_float_ok: 'Float recorded', ot_count_confirm: 'Count & confirm', ot_counted_cash: 'Cash handed over', ot_counted_elec: 'Electronic transferred to the shop',
    ot_notes: 'Notes (optional)', ot_confirm_count: 'Confirm the count? It cannot be edited afterwards.', ot_count_ok: 'Count is correct and confirmed', ot_count_diff: 'Confirmed, difference:',
    ot_custody_note_w: 'When you confirm: the cash is added to the day closing total and to the expected cash of your shift; any float given from the drawer is deducted from the shift that gave it.',
    ot_custody_note_d: 'When you confirm: the cash is added to the day closing total only, without touching any shift cash.',
    ot_confirmed_cash: 'Confirmed delivery cash', ot_confirmed_elec: 'Confirmed electronic', ot_diff: 'Count difference', ot_pending_warn: 'Driver custody not counted yet:',
    ot_cash_opts: 'Delivery cash custody', ot_opt_float: 'Drivers take a float from the drawer', ot_opt_acct: 'Allow electronic payment to the driver account', ot_opt_settle: 'Confirmed custody cash enters the confirming employee shift',
    ot_info_float: 'When on: you can give a driver a starting float before he leaves (from the "Driver custody" screen). The float is charged to the driver and counted with him at the end of the day together with the order cash, and it comes back in the count. When off: the custody is only the money of the orders he delivered.',
    ot_info_acct: 'Example: the customer pays by InstaPay. When off: the cashier can only record the money as received on the shop account (like any electronic payment at the cashier). When on: he can pick "driver account"; the amount is then put in the driver custody and the driver must hand it over (cash or transfer to the shop) at the count. Cash always goes to the driver custody in both cases.',
    ot_info_settle: 'The difference: ● On: the cash the driver hands over is added to the expected cash of the shift of whoever confirms the count (it must really be in his drawer and counted at the end of his shift), and any float given from the drawer is deducted from the shift that gave it. Pick it when the cashier receives the money in his drawer. ● Off: the cash only goes to the day closing total without affecting any shift cash. Pick it when the money goes to the owner, a manager or a safe outside the cashier drawer, so the cashier count shows no false shortage or surplus.',
    ot_e_notdisp: 'The order must be out for delivery first', ot_e_acct: 'Paying to the driver account is not allowed in settings', ot_e_floatoff: 'Float is turned off in settings', ot_e_amount: 'Enter a valid amount', ot_e_usedeliver: 'This order is closed with the "Delivered" button'
});
