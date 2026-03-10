import React from "react";
import { NotificationToast } from "./design-system/organisms/NotificationToast";

function App() {
  return (
    <div className="app-root">
      <h1>Notification Toast (Atomic Design)</h1>

      <NotificationToast
        variant="success"
        title="Успіх"
        body="Ваші зміни були успішно збережені."
      />

      <NotificationToast
        variant="error"
        title="Помилка"
        body="Сталася помилка. Спробуйте ще раз пізніше."
      />
    </div>
  );
}

export default App;


