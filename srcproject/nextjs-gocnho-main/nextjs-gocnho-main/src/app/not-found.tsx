import Link from "next/link";

export default function NotFound() {
    return (
        <div
            style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#f9fafb",
            }}
        >
            <div
                style={{
                    textAlign: "center",
                    background: "white",
                    padding: "60px 80px",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                }}
            >
                <h1
                    style={{
                        fontSize: "90px",
                        margin: "0",
                        color: "#111",
                        fontWeight: "700",
                    }}
                >
                    404
                </h1>

                <h2
                    style={{
                        marginTop: "10px",
                        fontSize: "24px",
                    }}
                >
                    Trang không tồn tại
                </h2>

                <p
                    style={{
                        color: "#6b7280",
                        marginTop: "10px",
                    }}
                >
                    Có thể đường dẫn bị sai hãy kiểm tra lại!
                </p>

                <Link
                    href="/"
                    style={{
                        display: "inline-block",
                        marginTop: "30px",
                        padding: "12px 26px",
                        background: "#2563eb",
                        color: "white",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: "600",
                    }}
                >
                    ← Quay lại trang chủ
                </Link>
            </div>
        </div>
    );
}