import { useState } from "react";
import { createQpdfRunner } from "qpdf-run";
import "./style.css";

const workerUrl = new URL("qpdf-run/worker", import.meta.url).href;
const qpdfJsUrl = new URL("qpdf-run/qpdf.js", import.meta.url).href;
const wasmUrl = new URL("qpdf-run/qpdf.wasm", import.meta.url).href;

function App() {
  const [mode, setMode] = useState("protect");
  const [file, setFile] = useState(null);

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const selectFile = (selectedFile) => {
    setError("");
    setMessage("");

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("الملف المختار ليس ملف PDF.");
      return;
    }

    setFile(selectedFile);
  };

  const handleFileChange = (e) => {
    selectFile(e.target.files?.[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    selectFile(e.dataTransfer.files?.[0]);
  };

  const generateOwnerPassword = () => {
    const array = new Uint32Array(8);
    crypto.getRandomValues(array);

    return Array.from(array)
      .map((n) => n.toString(36))
      .join("");
  };

  const downloadFile = (bytes, originalName) => {
    const blob = new Blob([bytes], {
      type: "application/pdf",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    // يحافظ على اسم الملف الأصلي
    a.download = originalName;

    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  };

  const runQpdf = async (args) => {
    const runner = await createQpdfRunner({
      workerUrl,
      qpdfJsUrl,
      wasmUrl,
    });

    try {
      const bytes = new Uint8Array(await file.arrayBuffer());

      const result = await runner.run({
        inputs: {
          "input.pdf": bytes,
        },

        args,

        outputs: ["output.pdf"],
      });

      if (!result.ok || !result.outputs["output.pdf"]) {
        throw new Error(
          result.stderr?.join("\n") ||
            "فشلت معالجة ملف PDF."
        );
      }

      return result.outputs["output.pdf"];
    } finally {
      await runner.destroy();
    }
  };

  const protectPdf = async () => {
    if (!password) {
      setError("اكتب كلمة المرور.");
      return;
    }

    if (password.length < 4) {
      setError("يفضل أن تكون كلمة المرور 4 أحرف أو أكثر.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("جاري تشفير ملف PDF...");

    try {
      const ownerPassword = generateOwnerPassword();

      const output = await runQpdf([
        "--encrypt",
        `--user-password=${password}`,
        `--owner-password=${ownerPassword}`,
        "--bits=256",
        "--",
        "input.pdf",
        "output.pdf",
      ]);

      downloadFile(output, file.name);

      setMessage("تمت حماية الملف بنجاح 🔒");
    } catch (err) {
      console.error(err);

      setError(
        "تعذر حماية الملف. تأكد أن ملف PDF صالح."
      );

      setMessage("");
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async () => {
    if (!password) {
      setError("اكتب كلمة المرور الحالية.");
      return;
    }

    if (!newPassword) {
      setError("اكتب كلمة المرور الجديدة.");
      return;
    }

    if (newPassword.length < 4) {
      setError(
        "كلمة المرور الجديدة يجب أن تكون 4 أحرف أو أكثر."
      );
      return;
    }

    if (password === newPassword) {
      setError(
        "كلمة المرور الجديدة يجب أن تكون مختلفة عن الحالية."
      );
      return;
    }

    setLoading(true);
    setError("");
    setMessage("جاري تغيير كلمة المرور...");

    try {
      const ownerPassword = generateOwnerPassword();

      const output = await runQpdf([
        `--password=${password}`,
        "--encrypt",
        `--user-password=${newPassword}`,
        `--owner-password=${ownerPassword}`,
        "--bits=256",
        "--",
        "input.pdf",
        "output.pdf",
      ]);

      downloadFile(output, file.name);

      setMessage(
        "تم تغيير كلمة المرور بنجاح 🔑"
      );
    } catch (err) {
      console.error(err);

      setError(
        "تعذر تغيير كلمة المرور. تأكد من أن كلمة المرور الحالية صحيحة."
      );

      setMessage("");
    } finally {
      setLoading(false);
    }
  };

  const removePassword = async () => {
    if (!password) {
      setError("اكتب كلمة المرور الحالية.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("جاري إزالة كلمة المرور...");

    try {
      const output = await runQpdf([
        `--password=${password}`,
        "--decrypt",
        "--",
        "input.pdf",
        "output.pdf",
      ]);

      downloadFile(output, file.name);

      setMessage(
        "تمت إزالة كلمة المرور بنجاح 🔓"
      );
    } catch (err) {
      console.error(err);

      setError(
        "تعذر إزالة كلمة المرور. تأكد من أن كلمة المرور الحالية صحيحة."
      );

      setMessage("");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      setError("اختر ملف PDF أولًا.");
      return;
    }

    if (mode === "protect") {
      await protectPdf();
    }

    if (mode === "change") {
      await changePassword();
    }

    if (mode === "remove") {
      await removePassword();
    }
  };

  const changeMode = (newMode) => {
    setMode(newMode);

    setPassword("");
    setNewPassword("");

    setError("");
    setMessage("");
  };

  const modeTitle = {
    protect: "حماية ملف PDF",
    change: "تغيير كلمة المرور",
    remove: "إزالة كلمة المرور",
  };

  return (
    <div className="app" dir="rtl">

      <div className="container">

        {/* الشعار */}
        <header className="header">

  <img
    className="main-logo"
    src="/dpdf locker logo2.png"
    alt="dpdf locker"
  />

  <p>
    حماية وإدارة ملفات PDF بسهولة وأمان
  </p>

</header>

        {/* الخيارات */}
        <div className="mode-tabs">

          <button
            className={
              mode === "protect" ? "active" : ""
            }
            onClick={() =>
              changeMode("protect")
            }
          >
            <span>🔒</span>
            حماية PDF
          </button>

          <button
            className={
              mode === "change" ? "active" : ""
            }
            onClick={() =>
              changeMode("change")
            }
          >
            <span>🔑</span>
            تغيير كلمة المرور
          </button>

          <button
            className={
              mode === "remove" ? "active" : ""
            }
            onClick={() =>
              changeMode("remove")
            }
          >
            <span>🔓</span>
            إزالة كلمة المرور
          </button>

        </div>

        <main className="card">

          <div className="section-title">

            <h2>{modeTitle[mode]}</h2>

            <p>
              {mode === "protect"
                ? "أضف كلمة مرور لحماية ملف PDF."
                : mode === "change"
                ? "غيّر كلمة المرور الحالية لملف PDF."
                : "أزل كلمة المرور من ملف PDF محمي."}
            </p>

          </div>

          {/* رفع الملف */}
          <div
            className={`drop-zone ${
              file ? "has-file" : ""
            }`}
            onDragOver={(e) =>
              e.preventDefault()
            }
            onDrop={handleDrop}
          >

            <input
              id="pdfInput"
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFileChange}
            />

            <label htmlFor="pdfInput">

              <div className="upload-icon">
                {file ? "📄" : "↑"}
              </div>

              {file ? (
                <>
                  <strong>
                    {file.name}
                  </strong>

                  <span>
                    {(
                      file.size /
                      1024 /
                      1024
                    ).toFixed(2)}{" "}
                    MB
                  </span>
                </>
              ) : (
                <>
                  <strong>
                    اسحب ملف PDF هنا
                  </strong>

                  <span>
                    أو اضغط لاختيار ملف من جهازك
                  </span>
                </>
              )}

            </label>

          </div>

          {file && (
            <button
              className="remove-file"
              onClick={() => {
                setFile(null);
                setError("");
                setMessage("");
              }}
            >
              إزالة الملف
            </button>
          )}

          {/* كلمة المرور الحالية */}
          {mode !== "protect" && (
            <div className="field">

              <label>
                كلمة المرور الحالية
              </label>

              <div className="password-box">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="أدخل كلمة المرور الحالية"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? "إخفاء"
                    : "إظهار"}
                </button>

              </div>

            </div>
          )}

          {/* كلمة المرور عند الحماية */}
          {mode === "protect" && (
            <div className="field">

              <label>
                كلمة المرور
              </label>

              <div className="password-box">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="اكتب كلمة المرور"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? "إخفاء"
                    : "إظهار"}
                </button>

              </div>

            </div>
          )}

          {/* كلمة المرور الجديدة */}
          {mode === "change" && (
            <div className="field">

              <label>
                كلمة المرور الجديدة
              </label>

              <div className="password-box">

                <input
                  type={
                    showNewPassword
                      ? "text"
                      : "password"
                  }
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(
                      e.target.value
                    )
                  }
                  placeholder="اكتب كلمة المرور الجديدة"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowNewPassword(
                      !showNewPassword
                    )
                  }
                >
                  {showNewPassword
                    ? "إخفاء"
                    : "إظهار"}
                </button>

              </div>

            </div>
          )}

          {/* الرسائل */}
          {error && (
            <div className="error">
              ⚠️ {error}
            </div>
          )}

          {message && !error && (
            <div className="success">
              {message}
            </div>
          )}

          {/* زر التنفيذ */}
          <button
            className="main-button"
            disabled={loading}
            onClick={handleSubmit}
          >

            {loading ? (
              <>
                <span className="spinner"></span>
                جاري المعالجة...
              </>
            ) : mode === "protect" ? (
              <>
                <span>🔒</span>
                حماية الملف
              </>
            ) : mode === "change" ? (
              <>
                <span>🔑</span>
                تغيير كلمة المرور
              </>
            ) : (
              <>
                <span>🔓</span>
                إزالة كلمة المرور
              </>
            )}

          </button>

        </main>

        <footer className="footer">

  <div className="sponsor">

    <span>
      برعاية
    </span>

    <a
      href="https://diriyahstudios.netlify.app/"
      target="_blank"
      rel="noopener noreferrer"
      className="diriyah-link"
    >
      <img
        src="/diriyah-studios.svg"
        alt="by Diriyah Studios"
      />
    </a>

  </div>


  <div className="copyright">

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

  </div>


  <div className="legal-links">

    <a href="/privacy">
      سياسة الخصوصية
    </a>

    <span>•</span>

    <a href="/terms">
      الشروط والأحكام
    </a>

  </div>

</footer>

      </div>

    </div>
  );
}

export default App;