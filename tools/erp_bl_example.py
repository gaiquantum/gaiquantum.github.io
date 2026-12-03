"""AI ERP 예측 → 블랙-리터만 적용 예제 (가상 데이터, 재현용 시드 고정)
실행: python3 tools/erp_bl_example.py
"""
import numpy as np
from sklearn.linear_model import Ridge
from sklearn.ensemble import GradientBoostingRegressor

import sys
rng = np.random.default_rng(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
T = 720  # 60년 월별(가상)

def ar1(mu, phi, sd, n, x0=None):
    x = np.empty(n); x[0] = mu if x0 is None else x0
    for t in range(1, n): x[t] = mu + phi * (x[t-1] - mu) + sd * rng.standard_normal()
    return x

EY   = ar1(4.6, 0.92, 0.45, T)            # 이익수익률(%)
Y10  = ar1(4.4, 0.92, 0.35, T)           # 미 10년물(%)
GAP  = EY - Y10                            # 일드 갭(%p)
SLP  = ar1(1.0, 0.92, 0.30, T)            # 10년-2년 스프레드(%p)
CS   = np.maximum(ar1(1.0, 0.90, 0.18, T), 0.3)   # 신용스프레드(%p)
VIX  = np.exp(ar1(np.log(19), 0.90, 0.12, T))     # 변동성지수

# 참(true) 연간 기대초과수익률(%): 선형 + 비선형(공포 국면 반등) 효과
def true_ann(gap, slp, cs, vix):
    return 2.5 + 3.5 * gap + 3.0 * slp + 6.0 * (cs - 1.0) + 12.0 * np.maximum(vix - 26, 0) / 10
mu_ann = true_ann(GAP, SLP, CS, VIX)
r_m = np.r_[0.0, mu_ann[:-1]] / 12 + 2.6 * rng.standard_normal(T)   # t월 수익률은 t-1월 상태가 결정, 연 잡음 변동성 약 9%

# 타깃: t+1~t+12 누적 초과수익률
H = 12
y = np.array([r_m[t+1:t+1+H].sum() if t + H < T else np.nan for t in range(T)])
X = np.column_stack([GAP, SLP, CS, VIX])

# 워크포워드: 매년 재학습, 타깃 겹침 방지 위해 12개월 퍼지
start = 240
preds = {k: np.full(T, np.nan) for k in ["hist", "ridge", "gbm", "ens"]}
for t in range(start, T - H):
    tr = np.arange(0, t - H)          # t 시점에 이미 실현된 타깃만 사용
    if (t - start) % 12 == 0:
        ridge = Ridge(alpha=5.0).fit(X[tr], y[tr])
        gbm = GradientBoostingRegressor(n_estimators=80, max_depth=2, learning_rate=0.05, subsample=0.8, min_samples_leaf=24, random_state=0).fit(X[tr], y[tr])
    preds["hist"][t] = y[tr].mean()
    preds["ridge"][t] = ridge.predict(X[t:t+1])[0]
    preds["gbm"][t] = gbm.predict(X[t:t+1])[0]
    preds["ens"][t] = 0.5 * preds["ridge"][t] + 0.5 * preds["gbm"][t]

oos = np.arange(start, T - H)
def r2_os(p):
    e, e0 = y[oos] - p[oos], y[oos] - preds["hist"][oos]
    return 1 - (e @ e) / (e0 @ e0)
print("== 표본 외 성과 (OOS %d개월) ==" % len(oos))
for k in ["hist", "ridge", "gbm", "ens"]:
    e = y[oos] - preds[k][oos]
    ic = np.corrcoef(preds[k][oos], y[oos])[0, 1] if k != "hist" else float("nan")
    print(f"{k:6s} RMSE={np.sqrt((e**2).mean()):6.2f}%  R2_OS={r2_os(preds[k]) if k!='hist' else 0:6.3f}  상관={ic:5.2f}")
sig_e = np.sqrt(((y[oos] - preds["ens"][oos]) ** 2).mean())
hit = np.mean(np.sign(preds["ens"][oos]) == np.sign(y[oos]))
print(f"앙상블 예측오차 표준편차 sigma_e = {sig_e:.2f}%, 방향 적중률 = {hit:.1%}")

# 최종 모델: 전체 실현 타깃으로 재학습 후 '현재' 입력으로 예측
tr = np.arange(0, T - H)
ridge = Ridge(alpha=5.0).fit(X[tr], y[tr])
gbm = GradientBoostingRegressor(n_estimators=80, max_depth=2, learning_rate=0.05, subsample=0.8, min_samples_leaf=24, random_state=0).fit(X[tr], y[tr])
x_now = np.array([[4.00 - 5.08, 0.22, 0.90, 17.0]])  # 일드 갭, 10-2, 신용스프레드, VIX
p_r, p_g = ridge.predict(x_now)[0], gbm.predict(x_now)[0]
Q1 = 0.5 * p_r + 0.5 * p_g
print("\n== 현재 입력 ==", x_now.ravel())
print(f"Ridge={p_r:.2f}%  GBM={p_g:.2f}%  앙상블 Q_AI={Q1:.2f}%  (참값 {true_ann(*x_now.ravel()):.2f}%)")
print("Ridge 계수:", np.round(ridge.coef_, 3), "절편", round(ridge.intercept_, 3))
mean_x = X[tr].mean(0)
print("특성 평균:", np.round(mean_x, 2))
print("기여도(계수×(현재-평균)):", np.round(ridge.coef_ * (x_now.ravel() - mean_x), 2), "기준값", round(ridge.predict(mean_x[None])[0], 2))

# ---------------- 블랙-리터만 ----------------
print("\n== 블랙-리터만 ==")
names = ["미국주식", "한국주식", "미국채10년"]
vol = np.array([0.16, 0.22, 0.08])
C = np.array([[1, .6, .1], [.6, 1, 0], [.1, 0, 1]])
S = np.outer(vol, vol) * C
w_mkt = np.array([0.60, 0.15, 0.25])
delta, tau = 2.5, 0.05
Pi = delta * S @ w_mkt
print("균형수익률 Pi(%):", np.round(Pi * 100, 2))
# 전망 1: 미국주식 초과수익률 = Q1 (AI ERP 모형)
# 전망 2: 한국주식이 미국주식보다 2.0%p 더 오름 (AI 국가 모형, 가정 sigma_e=10%)
P = np.array([[1, 0, 0], [-1, 1, 0]], float)
Q = np.array([Q1 / 100, 0.020])
sig_views = np.array([sig_e / 100, 0.10])
Om = np.diag(tau * sig_views ** 2)      # 전망 불확실성: tau * 예측오차분산
A = np.linalg.inv(tau * S) + P.T @ np.linalg.inv(Om) @ P
b = np.linalg.inv(tau * S) @ Pi + P.T @ np.linalg.inv(Om) @ Q
mu = np.linalg.solve(A, b)
w = np.linalg.solve(delta * S, mu)
print("Q(%):", np.round(Q * 100, 2), " Omega 대각:", np.round(np.diag(Om), 5))
print("사후 기대수익률 mu_BL(%):", np.round(mu * 100, 2))
print("최적비중(무제약):", np.round(w, 3), " 합", round(w.sum(), 3))
wn = w / w.sum()
print("합 1로 조정:", np.round(wn, 3))
# 전망 1의 사후 값이 Pi와 Q 사이 어디인지 (반영 비율)
k = (mu[0] - Pi[0]) / (Q[0] - Pi[0])
print(f"미국주식: Pi={Pi[0]*100:.2f}% → mu={mu[0]*100:.2f}% (Q 쪽으로 {k:.0%} 이동)")
# 민감도: 모형이 더 정확/부정확할 때
for s in [5.0, sig_e, 25.0]:
    Om2 = np.diag(tau * np.array([s / 100, 0.10]) ** 2)
    A2 = np.linalg.inv(tau * S) + P.T @ np.linalg.inv(Om2) @ P
    b2 = np.linalg.inv(tau * S) @ Pi + P.T @ np.linalg.inv(Om2) @ Q
    m2 = np.linalg.solve(A2, b2); w2 = np.linalg.solve(delta * S, m2)
    print(f"sigma_e={s:5.2f}% → mu_US={m2[0]*100:5.2f}%  비중={np.round(w2,3)}")

# 롱온리·완전투자 제약 최적화 (실무형)
from scipy.optimize import minimize
def long_only(m):
    f = lambda w: -(w @ m - delta / 2 * w @ S @ w)
    r = minimize(f, w_mkt, method="SLSQP", bounds=[(0, 1)] * 3, constraints=[{"type": "eq", "fun": lambda w: w.sum() - 1}])
    return r.x
print("\n롱온리 최적비중 — 균형(Pi):", np.round(long_only(Pi), 3), " BL(mu):", np.round(long_only(mu), 3))
er = lambda w, m: (w @ m * 100, np.sqrt(w @ S @ w) * 100)
for nm, ww in [("시장", w_mkt), ("BL 롱온리", long_only(mu))]:
    e, v = er(ww, mu); print(f"{nm}: 기대초과수익 {e:.2f}%, 변동성 {v:.2f}%, 샤프 {e/v:.2f}")
# 실무형: 시장비중 ±15%p 범위로 틸트 제한
def banded(m, band=0.15):
    f = lambda w: -(w @ m - delta / 2 * w @ S @ w)
    bnds = [(max(0, x - band), min(1, x + band)) for x in w_mkt]
    return minimize(f, w_mkt, method="SLSQP", bounds=bnds, constraints=[{"type": "eq", "fun": lambda w: w.sum() - 1}]).x
wb = banded(mu)
e, v = er(wb, mu)
print("±15%p 제한 BL 비중:", np.round(wb, 3), f"기대초과수익 {e:.2f}%, 변동성 {v:.2f}%, 샤프 {e/v:.2f}")
