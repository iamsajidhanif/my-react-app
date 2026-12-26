# Div/ Container

### 1. Modern Container (Recommended)

```
className="max-w-sm mx-auto p-6 mt-8 bg-gray-100 rounded-xl shadow-md border border-gray-100 grid gap-2"
```

### 2. Card Container

```
className=" grid gap-4 w-fit mt-8 mx-auto p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300"
```

### 3. Gradient Container

```
className="p-6 rounded-2xl bg-gradient-to-r from-blue-200 to-indigo-400 shadow-md border border-blue-500 max-w-sm grid gap-6 mx-auto mt-4"

```

### Common Direction Utilities

```
• Right/ Left: bg-linear-to-r or bg-linear-to-l (use bg-gradient-to-r in v3)

• Top/ Bottom: bg-linear-to-t or bg-linear-to-b (use bg-gradient-to-t in v3)

• Diagonal: bg-linear-to-tr, bg-linear-to-br, bg-linear-to-bl, bg-linear-to-tl

• Custom Angles (v4): Use degrees directly like bg-linear-65 or arbitrary values like bg-linear-[25deg]
```

### Radial & Conic

```
• A radial gradient radiates outward from a center point like a spotlight.

• A conic gradient sweeps colors around a center point like hands on a clock.
```

### Custom Hex Colors

```
Wrap custom hex or RGB values in square brackets, such as from-[#1a2b3c] and to-[#ff5500]

```

### Multi-Color Gradients (Adding a Middle Color)

```
className="p-6 rounded-2xl bg-linear-135 from-purple-400 via-blue-300 to-purple-400 shadow-md border border-blue-500 w-fit grid gap-6 mx-auto mt-8"
```

### 4. Centered Container

```
className="max-w-5xl mx-auto px-4 py-8"
```

### 5. Dark Container

```
className="p-6 bg-gray-900 text-white rounded-xl shadow-lg border border-gray-700"
```

### 6. Flex Container

```
className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 bg-gray-50 rounded-xl"
```

### 7. Grid Container

```
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6"
```

<br>
<br>

# Heading

### 1. Simple H1

```
className="text-4xl md:text-5xl font-bold mx-auto"
```

### 2. Tracking & Leading H1

```
className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6"
```

### 3. Gradient H1

```
className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
```

### 4. Heading H2

```
className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight mb-4"
```

### 5. Underlined H2

```
className="text-2xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-5"
```

<br>
<br>

# Input

### 1. Simple Input

```
className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
```

### 2. Email Input

```
className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 transition duration-200"
```

### 3. Modern Input

```
className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition"
```

### 4. Dark Input

```
className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
```

<br>
<br>

# Button

### 1. Simple Button

```
<button className="bg-blue-600 text-white px-5 py-2.5 rounded-lg w-fit mx-auto">
  1. Simple Button
</button>
```

### 2. Hover Button

```
<button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md w-fit mx-auto">
  2. Hover Button
</button>
```

### 3. Transition Button

```
<button class="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-blue-700 active:scale-95 w-fit mx-auto">
  3. Transition Button
</button>
```

### 4. Gradient Button

```
<button className="text-lg px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg shadow-lg hover:opacity-90 transition w-fit mx-auto">
  4. Gradient Button
</button>
```

### 5. Outline Button

```
<button className="px-5 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition w-fit mx-auto">
  5. Outline Button
</button>
```

### Button Classes (Recommended)

```
className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg active:scale-95 transition-all duration-200 cursor-pointer"
```

### Professional UI

```
rounded-lg, transition-all, duration-200, focus:ring-2
```

### Responsive classes

```
md:text-5xl
```

<br>
<br>

# Quick reference

### H1

```
className="text-4xl md:text-5xl font-extrabold tracking-tight mx-auto"
```

### H2

```
className="text-2xl md:text-3xl font-bold tracking-tight"
```

### Input

```
className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
```

### Button

```
className="px-5 py-2.5 bg-blue-600 text-white rounded-lg"
```

<br>
<br>

# Tailwind class

### Displays cards using flexbox

```
flex
```

<br>

### Moves cards to the next line when space runs out

```
flex-wrap
```

<br>

### Adds spacing between cards

```
gap-4
```

<br>

### Makes the box fit its content

```
w-fit
```

<br>

### Prevents boxes from exceeding available width

```
max-w-full
```

<br>

### Gives boxes a gray background

```
bg-gray-200
```

<br>

### Adds internal spacing

```
p-5
```

<br>

### Adds rounded corners

```
rounded-xl
```

<br>

### Adds a subtle shadow

```
shadow-sm
```

### Set min height of an element to the full height of the browser screen

```
min-h-screen
```
