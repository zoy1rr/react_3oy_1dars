import { useEffect, useState } from 'react';
import './App.css';
import { useTranslation } from 'react-i18next';
import "./i18n.js"

function App() {
  const { t, i18n } = useTranslation();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {

    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <div className='container'>

      <header>
        <h1>{t("logo")}</h1>
        <nav>
          <ul>
            <li><a href="#">{t("menu1")}</a></li>
            <li><a href="#">{t("menu2")}</a></li>
            <li><a href="#">{t("menu3")}</a></li>
          </ul>
        </nav>




        <div className="btns">
          <select onChange={(e) => i18n.changeLanguage(e.target.value)} value={i18n.language}>
            <option value="en">English</option>
            <option value="ru">Russia</option>
            <option value="uz">Uzbek</option>
          </select>




          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </header>

      <div className="box">
        <div className="card">
          <h1>{t("title")}</h1>
          <p>Lorem Ipsum is simply dummy text of the printing <br /> and typesetting industry. Lorem Ipsum has been the <br />industry's standard. </p>
          <button className='btn'>{t("btn")}</button>
        </div>

        <div className="card2">
          <img src="./Rectangle 24.png" alt="" />
        </div>
      </div>

    </div>
  );
}

export default App;
