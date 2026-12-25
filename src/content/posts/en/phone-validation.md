---
title: "Fun Project: Phone Numbers Validation Tool using NumVerify API"
description: "A small Python tool from 2018 that checks which phone numbers are real."
date: 2018-10-27
category: tech
cover: /images/covers/phone-validation.svg
keywords: ["Python", "API", "phone", "电话"]
---

<img src="/images/posts/old/random.png" alt="" loading="lazy" />

Author: LI LIU (1st yr master's student at UChicago)

10/26/18: basic framework

10/27/18: add multiple conditions for verifying valid numbers


```python
import pandas as pd
```


```python
#Read in file
Num = pd.read_excel('PhoneSurvey.xlsx', 
                    names=['ID','Phone','Response','Party','Age'])
```

### Example: Random-genrated Numbers in Philadelphia (Code 267)


```python
Num["Code"] = 267
Num["PN"] = Num["Code"].astype(str) + Num["Phone"].astype(str)
Num.head()
```
<div>
<table border="1" class="dataframe">
  <thead>
    <tr style="text-align: right;">
      <th></th>
      <th>ID</th>
      <th>Phone</th>
      <th>Response</th>
      <th>Party</th>
      <th>Age</th>
      <th>Code</th>
      <th>PN</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>0</th>
      <td>1</td>
      <td>431••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267431••••</td>
    </tr>
    <tr>
      <th>1</th>
      <td>2</td>
      <td>692••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267692••••</td>
    </tr>
    <tr>
      <th>2</th>
      <td>3</td>
      <td>691••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267691••••</td>
    </tr>
    <tr>
      <th>3</th>
      <td>4</td>
      <td>360••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267360••••</td>
    </tr>
    <tr>
      <th>4</th>
      <td>5</td>
      <td>889••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267889••••</td>
    </tr>
  </tbody>
</table>
</div>



### Create a free account to get access key 

One account is good for to 250 API requests.

Go to https://numverify.com/documentation!

#### Define the fucntion


```python
import urllib.request, json 
list=[]

#Replace with access key
key = "###"

def validtest(number):
    '''
    Return the indicator list of whether number is valid or not.
    '''
    link = "http://apilayer.net/api/validate?access_key="+key+"&number="+\
            number + "&country_code=US&format=1"
    with urllib.request.urlopen(link) as url:
         data = json.loads(url.read().decode())
            
         #Specify conditions for valid numbers
         if data["valid"] == True and data['carrier'] !='' and data['location'] !='' and data['line_type'] !='':
            list.append(1)
         else:
            list.append(0)
                
    return data

```

#### Run the function


```python
for num in Num["PN"]:
    validtest(num)
res = pd.Series(list)
Num["Label"] = res.values
```


```python
#Counts of valid numbers
sum(list)
```




    60




```python
#Test single number
#validtest("my number")
```


```python
Num.head()
```
<div>
<table border="1" class="dataframe">
  <thead>
    <tr style="text-align: right;">
      <th></th>
      <th>ID</th>
      <th>Phone</th>
      <th>Response</th>
      <th>Party</th>
      <th>Age</th>
      <th>Code</th>
      <th>PN</th>
      <th>Label</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>0</th>
      <td>1</td>
      <td>431••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267431••••</td>
      <td>1</td>
    </tr>
    <tr>
      <th>1</th>
      <td>2</td>
      <td>692••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267692••••</td>
      <td>0</td>
    </tr>
    <tr>
      <th>2</th>
      <td>3</td>
      <td>691••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267691••••</td>
      <td>0</td>
    </tr>
    <tr>
      <th>3</th>
      <td>4</td>
      <td>360••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267360••••</td>
      <td>0</td>
    </tr>
    <tr>
      <th>4</th>
      <td>5</td>
      <td>889••••</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>NaN</td>
      <td>267</td>
      <td>267889••••</td>
      <td>1</td>
    </tr>
  </tbody>
</table>
</div>



### Save the output


```python
Num.to_excel('data.xlsx')
```
