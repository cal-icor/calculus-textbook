(exponents-and-logarithms)=
# 0.4 Exponents and logarithms

## Exponent rules

For appropriate real numbers and integers $m,n$,

$$
a^m a^n=a^{m+n},\qquad
\frac{a^m}{a^n}=a^{m-n},\qquad
(a^m)^n=a^{mn}.
$$

Also,

$$
a^{-n}=\frac{1}{a^n},
\qquad
a^{1/n}=\sqrt[n]{a}.
$$

The bases and domains matter. For example, $\sqrt{x^2}=|x|$ for real $x$.

```{warning}
Exponents do not distribute over addition:
$(a+b)^2\ne a^2+b^2$ in general.
```

## Exponential functions

An exponential function $f(x)=b^x$ has constant base $b>0$, $b\ne1$, and
variable exponent $x$.

- If $b>1$, then $b^x$ grows as $x$ increases.
- If $0<b<1$, then $b^x$ decays as $x$ increases.
- Its domain is all real numbers and its range is $(0,\infty)$.

The number $e\approx2.71828$ is the natural base used throughout calculus.

## Logarithms are inverses

For $b>0$ and $b\ne1$,

$$
\log_b(x)=y \quad\Longleftrightarrow\quad b^y=x.
$$

Therefore,

$$
\log_b(b^x)=x
\quad\text{and}\quad
b^{\log_b x}=x\quad(x>0).
$$

The natural logarithm is $\ln x=\log_e x$.

The graph makes the inverse relationship visible. A point $(x,b^x)$ on the
exponential graph becomes $(b^x,x)$ on the logarithm graph.

```{anywidget} ../_widgets/exponential_log.js
{"base": "2", "x": 1}
```

### Questions for the graphs

1. Change the base. Which features stay the same?
2. Move $x$ and compare the two highlighted points.
3. Why does the logarithm graph appear only for positive inputs?

## Logarithm rules

For $x>0$ and $y>0$,

$$
\log_b(xy)=\log_bx+\log_by,
$$

$$
\log_b\left(\frac{x}{y}\right)=\log_bx-\log_by,
$$

$$
\log_b(x^r)=r\log_bx.
$$

There is no corresponding sum rule:
$\log_b(x+y)\ne\log_bx+\log_by$ in general.

## Quick practice

```{anywidget} ../_widgets/knowledge_check.js
{
  "label": "Exponent and logarithm practice",
  "questions": [
    {"type": "select", "prompt": "Rewrite 8^(2/3) using a root and evaluate it.", "options": [{"value": "a", "label": "(∛8)² = 4"}, {"value": "b", "label": "√(8³) = 16"}, {"value": "c", "label": "2∛8 = 4"}], "answer": "a"},
    {"type": "text", "prompt": "Solve 3^(x + 1) = 27 for x.", "placeholder": "x = __", "accepted": ["2", "x=2"]},
    {"type": "select", "prompt": "Expand ln(x²√y/z), where x, y, z > 0.", "options": [{"value": "a", "label": "2 ln x + ½ ln y − ln z"}, {"value": "b", "label": "2 ln x + 2 ln y − ln z"}, {"value": "c", "label": "ln x² + ln y − ln z"}], "answer": "a"},
    {"type": "text", "prompt": "Solve ln x = 2.", "placeholder": "x = __", "accepted": ["e^2", "e²", "x=e^2", "x=e²"]}
  ]
}
```
