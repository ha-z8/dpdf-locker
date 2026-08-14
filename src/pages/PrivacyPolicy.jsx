import { Link } from "react-router-dom";

function PrivacyPolicy() {
  return (
    <div className="legal-page" dir="rtl">

      <div className="legal-container">

        <Link to="/" className="back-link">
          ← العودة إلى dpdf locker
        </Link>

        <img
          src="/dpdf locker logo.png"
          alt="dpdf locker"
          className="legal-logo"
        />

        <h1>سياسة الخصوصية</h1>

        <p className="updated">
          آخر تحديث: 14 أغسطس 2026
        </p>

        <section>
          <h2>1. مقدمة</h2>

          <p>
            نحن في dpdf locker نحترم خصوصية
            المستخدمين ونسعى إلى توفير تجربة
            آمنة وبسيطة عند استخدام خدمات
            الموقع.
          </p>
        </section>

        <section>
          <h2>2. ملفات PDF</h2>

          <p>
            تتم معالجة ملفات PDF داخل متصفح
            المستخدم باستخدام تقنيات WebAssembly
            ولا يتم رفع ملفات PDF إلى خوادم
            dpdf locker أثناء عملية الحماية أو
            تغيير كلمة المرور أو إزالتها.
          </p>
        </section>

        <section>
          <h2>3. كلمات المرور</h2>

          <p>
            كلمات المرور التي يدخلها المستخدم
            تستخدم محليًا أثناء معالجة الملف
            ولا يتم إرسالها إلى خوادم الموقع.
          </p>
        </section>

        <section>
          <h2>4. البيانات الشخصية</h2>

          <p>
            لا يتطلب dpdf locker إنشاء حساب
            لاستخدام وظائف حماية ملفات PDF
            الأساسية.
          </p>
        </section>

        <section>
          <h2>5. التخزين المحلي</h2>

          <p>
            قد يستخدم الموقع تقنيات التخزين
            المحلية وService Worker لتوفير
            تجربة أسرع ودعم تشغيل الموقع دون
            اتصال بالإنترنت بعد تحميله.
          </p>
        </section>

        <section>
          <h2>6. ملفات تعريف الارتباط</h2>

          <p>
            لا يعتمد dpdf locker على ملفات
            تعريف الارتباط لتخزين ملفات PDF
            الخاصة بالمستخدم.
          </p>
        </section>

        <section>
          <h2>7. الأمان</h2>

          <p>
            نستخدم تقنيات المتصفح الحديثة
            لمعالجة الملفات محليًا وتقليل الحاجة
            إلى إرسال الملفات إلى خوادم خارجية.
          </p>
        </section>

        <section>
          <h2>8. التحديثات</h2>

          <p>
            قد يتم تحديث سياسة الخصوصية من وقت
            لآخر بما يتوافق مع تطوير خدمات
            dpdf locker.
          </p>
        </section>

        <section>
          <h2>9. التواصل</h2>

          <p>
            للاستفسارات المتعلقة بالخصوصية أو
            الموقع، يرجى استخدام وسيلة التواصل
            الرسمية التي يوفرها مالك الخدمة.
          </p>
        </section>

        <footer className="legal-footer">
          جميع الحقوق محفوظة ©{" "}
    {new Date().getFullYear()}{" "}
    |{" "}

    <a
      href="#"
      target=""
      rel="noopener noreferrer"
    >
      dpdf locker
    </a>
        </footer>

      </div>

    </div>
  );
}

export default PrivacyPolicy;