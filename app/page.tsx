"use client";

import { FormEvent } from "react";
import styles from "./page.module.css";

export default function HomePage() {
  const handleBookingScroll = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBusinessHours = () => {
    alert("营业时间：周一至周日 9:00-21:00");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert("预约提交成功！我们会尽快联系你。");
    event.currentTarget.reset();
  };

  return (
    <>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.nav}`}>
          <div className={styles.logo}>
            泡泡<span>爪爪</span>宠物洗护
          </div>
          <div className={styles.navLinks}>
            <a href="#services">服务</a>
            <a href="#pricing">价格</a>
            <a href="#booking">预约</a>
            <a href="#contact">联系</a>
          </div>
        </div>
      </header>

      <main className={styles.container}>
        <section className={styles.hero} id="home">
          <div>
            <h1>让每一只毛孩子，都香香软软回家</h1>
            <p>
              专业洗护、美容造型、耳道清洁、指甲护理一站式服务。全程温和无刺激洗护产品，细心对待每一次到店。
            </p>
            <button
              className={`${styles.btn} ${styles.btnPrimary}`}
              onClick={handleBookingScroll}
              type="button"
            >
              立即预约
            </button>
            <button
              className={`${styles.btn} ${styles.btnSecondary}`}
              onClick={handleBusinessHours}
              type="button"
            >
              营业时间
            </button>
          </div>
          <div className={styles.heroCard}>
            <img
              src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80"
              alt="宠物洗护"
              className={styles.heroCardImg}
            />
            <div className={styles.heroBadges}>
              <div>无笼等待</div>
              <div>一宠一消毒</div>
              <div>接送服务</div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="services">
          <h2>热门服务</h2>
          <p className={styles.sectionSub}>根据体型和毛发状态个性化护理方案</p>
          <div className={styles.cards}>
            <article className={styles.card}>
              <h3>基础洗护</h3>
              <p>洗澡、吹干、梳毛、清洁眼周，适合日常维持清爽。</p>
            </article>
            <article className={styles.card}>
              <h3>深层护理</h3>
              <p>加赠毛发护理膜和皮肤舒缓喷雾，减少打结与静电。</p>
            </article>
            <article className={styles.card}>
              <h3>精修造型</h3>
              <p>修剪脚底毛、面部轮廓与整体线条，拍照更上镜。</p>
            </article>
          </div>
        </section>

        <section className={styles.section} id="pricing">
          <h2>透明价格</h2>
          <p className={styles.sectionSub}>不同体型价格不同，现场无隐形加价</p>
          <div className={styles.cards}>
            <article className={styles.card}>
              <h3>小型犬 / 猫</h3>
              <p>体重 1-8kg</p>
              <p className={styles.price}>¥88 起</p>
            </article>
            <article className={styles.card}>
              <h3>中型犬</h3>
              <p>体重 8-18kg</p>
              <p className={styles.price}>¥128 起</p>
            </article>
            <article className={styles.card}>
              <h3>大型犬</h3>
              <p>体重 18kg+</p>
              <p className={styles.price}>¥188 起</p>
            </article>
          </div>
        </section>

        <section className={styles.section} id="booking">
          <h2>在线预约</h2>
          <p className={styles.sectionSub}>提交信息后，客服将在 10 分钟内联系确认</p>
          <div className={styles.contactGrid}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <input className={styles.input} type="text" placeholder="你的称呼" required />
              <input className={styles.input} type="tel" placeholder="联系电话" required />
              <select className={styles.select} required defaultValue="">
                <option value="">选择宠物类型</option>
                <option>狗狗</option>
                <option>猫咪</option>
                <option>其他</option>
              </select>
              <textarea className={styles.textarea} placeholder="宠物品种、体重、特殊需求" />
              <button className={`${styles.btn} ${styles.btnPrimary}`} type="submit">
                提交预约
              </button>
            </form>

            <div className={styles.contactBox} id="contact">
              <h3>到店信息</h3>
              <p>
                <strong>门店：</strong>泡泡爪爪宠物洗护店
              </p>
              <p>
                <strong>电话：</strong>400-888-5200
              </p>
              <p>
                <strong>地址：</strong>上海市浦东新区汪星路 88 号
              </p>
              <p>
                <strong>营业：</strong>周一至周日 9:00-21:00
              </p>
              <p>
                <strong>提示：</strong>首次到店建议提前预约，节假日名额较紧张。
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>© 2026 泡泡爪爪宠物洗护店 | 让爱宠每次出门都像走秀</footer>
    </>
  );
}
