---
title: "Notes on Business Concepts"
description: "My 2020 notes on marketing, decisions, algorithms and behavioral economics."
date: 2020-01-05
category: data
cover: /images/covers/notes-business.svg
keywords: ["business", "商业", "marketing", "营销", "behavioral economics", "行为经济学"]
---

## KPI

Conversion rate 

Click-Through Rate (CTR)

ROI

## Leadership/Communciation/Soft Skills

[Medium: Most Essential Skills for Data Scientists](https://towardsdatascience.com/most-essential-skills-for-data-scientists-and-how-do-we-educate-for-the-future-adc8a4bca0bb)

## Mindset

Read every day; Embrace change; Compliment; Forgive others; Talk about ideas; Continuously learn; Accept responsibility for failures; Have a sense of gratitude; Set goals; Develop life plans

## Data Policy

* Ethics

* Data governance
  
1. Capability that enables an organization to ensure that high data quality exists throughout the complete lifecycle of the data
  
2. Focus areas of data governance include availability, usability, consistency, data integrity and data security
  
[Wiki](https://en.wikipedia.org/wiki/Data_governance)

## Algorithmic Marketing

Relevant Textbook: Introduction to Algorithmic Marketing: Artificial Intelligence for Marketing Operations

Articles:

[HBR: You Need an Algorithm, Not a Data Scientist](https://hbr.org/2014/12/you-need-an-algorithm-not-a-data-scientist)

[HBR: The Perils of Algorithm-Based Marketing](https://hbr.org/2015/06/the-perils-of-algorithm-based-marketing)

### Decisions and Algorithms

  * "An algorithm is any well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values as output." ---CLRS Algorithms Textbook
  
  * "Algorithmic marketing refers to the use of computational methods to make, implement, monitor or improve marketing decisions based on available informational inputs." ---Sanjog Misra
  
  * A **decision** is an algorithm that outputs choices as a function of inputs to attain a goal (d = f(outcome, choices, models, data...)).
  
  * Building algorithms and softwares at scale to make decisions automatically, rather than people make decisions and repeat the process. (HOTW: "hands off the wheel" @ Amazon)
  
  * Prediction != Decision (Prediction relies on finding patterns in the ast data; Decision is much more complex and uncertain)
  
  * Steps: Objectives -> Theory -> Model -> Data -> Methods -> Implementation -> Monitoring -> Adaptation
  
   (Chicago approach: Theory before the Model and Data)
   
  * Example: 
  
  Objective: max profits
  
  Theory (Data Generating Process): 
  
  1. <math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>π</mi><mo>=</mo><mi>R</mi><mo>−</mo><mi>C</mi><mo>=</mo><mi>P</mi><mo>∗</mo><mi>Q</mi><mo>−</mo><mi>M</mi><mi>C</mi><mo>∗</mo><mi>Q</mi><mo>−</mo><mi>F</mi><mi>C</mi><mo>=</mo><mo stretchy="false">(</mo><mi>P</mi><mo>−</mo><mi>M</mi><mi>C</mi><mo stretchy="false">)</mo><mo>∗</mo><mi>Q</mi><mo stretchy="false">(</mo><mi>P</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo stretchy="false">)</mo><mo>−</mo><mi>F</mi><mi>C</mi></mrow></semantics></math>
  
  2. Consumers maxmize utility when making choices
  
  Model: Demand function/Discrete choice, <math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Q</mi><mo>=</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo>∗</mo><mi>P</mi><mo>+</mo><mi>ϵ</mi></mrow></semantics></math> 
  
  (In marketing, we are interested in predicting a and b, as they tell us how P changes Q)
  
  Data: Collect data on price experiments
  
  Methods: Optimization

<img src="/images/posts/old/biz-equation.png" alt="" loading="lazy" /> 

```r
Ex. Find the optimal price

pstar = function (a=10, b=-2, mc=1){
  # Quantity Demand Function
  q = function(p){return(a+b*p)}  
  rev = function(p){return(p*q(p))}
  cost = function(p){return(mc*q(p))}
  profit = function(p){return (rev(p) - cost(p))}
  result = optimize(profit, lower=1, upper=10, tol=1e-10, maximum = TRUE)
  pstar = result$maximum
  return(pstar)
}

# Call the function
pstar()
# optimal price is 3

curve(profits, 1, 10)
# Find Minimum
res = optimize(profits,interval=c(1,10), maximum=TRUE)
# Plot that point
points(x=res$maximum, y=res$objective,pch=19,col='red',cex=1.5)


# Stimulate data
set.seed = 1000
N = 1000
ps = runif(N) # prices as uniform random number between 0 and 1
qs = 10 - 2*ps + rnorm(N)
out = lm(qs~ps)
summary(out)
cf = coef(out)
pstar(cf[1], cf[2], 1)
# optimal price is 2.94
```

### Digital Audiences

#### Look-alike Model

the people-based method of targeting prospects who are the most like your best customers

Adv over traditional targeting: Use ML models to predict customers' values instead of just demographic variables

### Recommendation Systems 

### Matching Algorithms

### Personalization & Content Optimization 

### Programmatic Advertising

### Demand side platform (DSP)

### Real time bidding (RTB) auction

### Targeting and Retargeting

### Price Customization

### Multi Touch Attribution


## Marketing Strategy

### 4P

Price, Product, Place, Promotion

### 3C

Comapny, Customer, Competitor

### Attribution

Ex. improve attribution models and measure incremental lifts

### Segmentation

### Response modeling

### User engagement

### Conversion

### Churn Prediction

### Propensity

### Customer Life Time Value

### RFM (customer value)

### Funnel conversion

### Reactivation model

### Bass Model

### Consumer Choice Model

### Conjoint Analysis

### Price elasticity models

### Competitive intelligence

## Market Research

### Interviews

### Task-based usability testing

### Focus groups

### Consumer satisfaction

## Supply chain / logistics

Network optimization 

Inventory optimization

Product flow analysis

Operations planning

Production planning

Vehicle route optimization 

Discrete event simulation 

Financial accounting

## Behavioral Economics/Consumer Behavior

### Heuristics and Biases

#### Prospect Theory

* Also known as "loss-aversion theory"
  
* Psychological theory of decision-making under conditions of risk
  
* Original paper: [Kahneman and Tversky, 1979 in Econometrica](http://www.its.caltech.edu/~camerer/Ec101/ProspectTheory.pdf)
 
* For investors:

1. The prospect theory says that investors value gains and losses differently, placing more weight on perceived gains versus perceived losses.

2. An investor presented with a choice, both equal, will choose the one presented in terms of potential gains.

3. The prospect theory is part of behavioral economics, suggesting investors chose perceived gains because losses cause a greater emotional impact.

4.The certainty effect says individuals prefer certain outcomes over probable ones, while the isolation effect says individuals cancel out similar information when making a decision.

From [Investopedia-Prospect Theory](https://www.investopedia.com/terms/p/prospecttheory.asp)

#### Reference-Dependent Preferences
 
when utility from an outcome depends on comparisons to relevant “reference levels” or “reference points.”

#### Loss Aversion

people dislike losses relative to the reference point more than they like same-sized gains.

### Present-Biased Preferences (Self Control)

### Fairness

### Peer Effects

### Status Concerns

### Psychology of Incentives

### Behavioral Development

### Biased Beliefs (Overconfidence, Projection Bias, Emotion, etc.)

### Salience and Attention

### Prejudice and Discrimination

### Behavioral Finance

### Behavioral Household Finance

### Policy and Choice Architecture
