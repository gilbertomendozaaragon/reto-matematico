// Una sección por tema. Ver el formato para agregar hojas en README.md.
const HOJAS = [String.raw`
# A|Términos semejantes|Simplifica la expresión.
1|5x^2-3x-x^2+7x-8x^2+4x|-4x^2+8x|-3x^2-14x|-9x^2-8x|-4x^2-8x|A
- Agrupa los términos que tienen la misma letra y el mismo exponente. Hay un grupo con $x^2$ y otro con $x$.
- Suma los coeficientes de $x^2$ con su signo. $(5-1-8)x^2=-4x^2$.
- Para los términos de primer grado obtienes $(-3+7+4)x=8x$. Al juntar ambos grupos queda $-4x^2+8x$.

2|mn^2-5mn+3m^2n-8mn+2mn^2|6mn^2-13mn|3mn^2-13mn+3m^2n|6mn^2+13mn|4mn^2+3m^2n-13mn|B
- Distingue $mn^2$ de $m^2n$. El exponente 2 afecta a letras distintas.
- Reúne los términos iguales. $mn^2+2mn^2=3mn^2$ y $-5mn-8mn=-13mn$.
- Conserva el término $3m^2n$. El resultado es $3mn^2-13mn+3m^2n$.

3|4x-\{2x-3[x-(5x+2)-6]\}|18x+24|-2x+9|-10x-24|6x-24|C
- Empieza por el corchete. Distribuye el signo menos para obtener $x-5x-2-6=-4x-8$.
- Dentro de las llaves queda $2x-3(-4x-8)=2x+12x+24=14x+24$.
- Resta todo el grupo. $4x-(14x+24)=4x-14x-24=-10x-24$.

4|5-2\{-[6+(3x+2)-(-7x+1)-8]\}|-30x+3|18x+2|20x+7|20x+3|D
- Al restar el segundo paréntesis, $-(-7x+1)=7x-1$.
- Reduce el corchete. $6+3x+2+7x-1-8=10x-1$.
- El signo que precede al corchete da $-10x+1$. Sustituye y distribuye para obtener $5-2(-10x+1)=20x+3$.

5|3a+\{-5x-[-a+(9x-a-x)]\}|5a-13x|5a+13|5a+8x|a-10x|A
- Simplifica el paréntesis. $9x-a-x=8x-a$.
- Dentro del corchete queda $-a+8x-a=8x-2a$.
- Resta el corchete completo. $3a-5x-8x+2a=5a-13x$.

# A|Leyes de los exponentes|Simplifica y usa exponentes positivos.
6|4x^3y^2(-5xy^4)(-3y^3)|-60x^3y^9|60x^4y^9|-60x^4y^9|-4x^4y^9|B
- Multiplica los coeficientes. Los dos negativos dan un producto positivo, $4(-5)(-3)=60$.
- Suma los exponentes de la misma base. Para $x$ tienes $3+1=4$ y para $y$ tienes $2+4+3=9$.
- Combina los tres factores para obtener $60x^4y^9$.

7|8x^{a+3}(3x^{2a+1})|11x^{2a+3}|24x^{(a+3)(2a+1)}|24x^{3a+4}|24x^{2a+4}|C
- Multiplica los coeficientes, $8·3=24$.
- Las potencias tienen la misma base. Suma los exponentes completos, $(a+3)+(2a+1)=3a+4$.
- Escribe el producto como $24x^{3a+4}$.

8|2x^{1/4}(5x^{2/5})|10x^{3/9}|10x^{5/8}|10x^{1/10}|10x^{13/20}|D
- Multiplica $2·5=10$. Al multiplicar las potencias de $x$, sus exponentes se suman.
- Usa 20 como denominador común. $\frac{1}{4}+\frac{2}{5}=\frac{5}{20}+\frac{8}{20}=\frac{13}{20}$.
- El producto es $10x^{13/20}$.

9|4x^{1/3}y(3x-6x^2y^{-3}-2)|12x^{4/3}y-\frac{24x^{7/3}}{y^2}-8x^{1/3}y|12x^{1/3}y-24x^{2/3}y^{-3}-2|12x^{2/3}-24x^{1/6}y^{-3}-8|12x^{4/3}y-24x^{2/3}y^{-3}-8x^{1/3}y|A
- Distribuye el factor exterior en los tres términos. El primero queda $12x^{1/3+1}y=12x^{4/3}y$.
- En el segundo término suma los exponentes de cada letra. $-24x^{1/3+2}y^{1-3}=-24x^{7/3}y^{-2}$.
- El último término es $-8x^{1/3}y$. Como $y^{-2}=1/y^2$, el resultado es $12x^{4/3}y-\frac{24x^{7/3}}{y^2}-8x^{1/3}y$.

10|\frac{2}{3}a^2b^{-1}(5a+\frac{ab^2}{4})|\frac{10}{3}a^2+\frac{1}{6}a^3b|\frac{10}{3}\frac{a^3}{b}+\frac{1}{6}a^3b|\frac{10}{15}\frac{a^3}{b}+\frac{8}{3}a^3b|\frac{10}{3}a^3b+\frac{1}{6}a^3b|B
- Distribuye $\frac{2}{3}a^2b^{-1}$ en los dos términos.
- Al multiplicar por $5a$ obtienes $\frac{10}{3}a^3b^{-1}=\frac{10a^3}{3b}$.
- En el segundo producto, $\frac{2}{3}·\frac{1}{4}=\frac{1}{6}$ y $b^{-1}b^2=b$. La suma es $\frac{10a^3}{3b}+\frac{a^3b}{6}$.

11|\frac{12a^3b^2}{-4a^7bc^3}|\frac{-3a^4b}{c^3}|\frac{8a^4b}{c^3}|\frac{-3b^3}{a^4c^3}|\frac{-3b}{a^4c^3}|D
- Divide los coeficientes, $12/(-4)=-3$.
- Resta los exponentes de las bases iguales. $a^{3-7}=a^{-4}$ y $b^{2-1}=b$.
- Escribe $a^{-4}$ como $1/a^4$ y conserva $c^3$ en el denominador. Queda $\frac{-3b}{a^4c^3}$.

12|\frac{(-3a)^{-2}}{a^{-2}b^{-2}}|\frac{b^2}{9}|6a^4b^2|6b^2|9a^4b^2|A
- Invierte y eleva al cuadrado. $(-3a)^{-2}=\frac{1}{9a^2}$.
- El denominador es $\frac{1}{a^2b^2}$. Dividir por él equivale a multiplicar por $a^2b^2$.
- Cancela el factor común $a^2$ para obtener $\frac{a^2b^2}{9a^2}=\frac{b^2}{9}$.

13|(\frac{1}{3}x^4y^{-3})^{-2}|\frac{y^6}{9x^8}|\frac{6y^6}{x^8}|\frac{9y^6}{x^8}|\frac{x^8y^6}{9}|C
- Escribe el interior como $\frac{x^4}{3y^3}$.
- El exponente negativo invierte la fracción. Ahora debes elevar $\frac{3y^3}{x^4}$ al cuadrado.
- Eleva cada factor. $3^2=9$, $(y^3)^2=y^6$ y $(x^4)^2=x^8$. Queda $\frac{9y^6}{x^8}$.

14|\frac{(-2x^3y)^3y^4}{2x^4y^9}|4xy^3|\frac{-4x^5}{y^2}|\frac{4x^5}{y^5}|\frac{-3x^2}{y^2}|B
- El cubo conserva el signo negativo. $(-2x^3y)^3=-8x^9y^3$.
- Multiplica por $y^4$ para obtener el numerador $-8x^9y^7$.
- Divide entre $2x^4y^9$. Al restar exponentes queda $-4x^5y^{-2}=\frac{-4x^5}{y^2}$.

15|\frac{-3x^2y^5+9x^4y-10xy}{6xy^2}|\frac{1}{2}xy^3+\frac{3}{2}x^3y^3-\frac{5}{3}\frac{1}{y}|-\frac{1}{2}xy^3+\frac{3}{2}x^3y-\frac{5}{3}\frac{1}{y}|3xy^3+\frac{3}{2}x^3y-\frac{5}{3}\frac{1}{y}|-\frac{1}{2}xy^3+\frac{3}{2}\frac{x^3}{y}-\frac{5}{3}\frac{1}{y}|D
- Divide cada término entre $6xy^2$. El primero da $-\frac{1}{2}x^{2-1}y^{5-2}=-\frac{1}{2}xy^3$.
- El segundo da $\frac{3}{2}x^{4-1}y^{1-2}=\frac{3x^3}{2y}$. El tercero da $-\frac{10}{6y}=-\frac{5}{3y}$.
- Reúne los tres resultados sin perder sus signos. $-\frac{xy^3}{2}+\frac{3x^3}{2y}-\frac{5}{3y}$.

# A|División sintética|Resuelve utilizando división sintética.
16|\frac{x^3-x^2+2x-2}{x+1}|x^2+2x+4+\frac{6}{x+1}|x^2-2x+4-\frac{6}{x+1}|x^2+2x+4-\frac{6}{x+1}|x^2-2x+4+\frac{6}{x+1}|B
- El divisor $x+1$ se anula en $-1$. Anota los coeficientes $1,-1,2,-2$ y baja el primero.
- Multiplica por $-1$ y suma al siguiente coeficiente. Obtienes $-1-1=-2$, luego $2+2=4$ y al final $-2-4=-6$.
- Los tres primeros números forman el cociente $x^2-2x+4$. Agrega el residuo dividido entre el divisor. Queda $x^2-2x+4-\frac{6}{x+1}$, con $x≠-1$.

17|\frac{3a^3-4a^2+5a+6}{3a+2}|a^2-a+3|3a^2-6a+9|a^2+2a+3|a^2-2a+3|D
- Escribe el divisor como $3(a+\frac{2}{3})$. Para la división sintética usa $-\frac{2}{3}$ y los coeficientes $3,-4,5,6$.
- Baja el 3. Multiplica y suma en cada columna. Los resultados son $-4-2=-6$, $5+4=9$ y $6-6=0$.
- El residuo es cero. Divide el cociente provisional entre el factor 3 del divisor para obtener $\frac{3a^2-6a+9}{3}=a^2-2a+3$.

18|\frac{-\frac{1}{3}x^4-\frac{1}{6}x^2-7x-4}{x+3}|-\frac{x^3}{3}+x^2-\frac{17}{6}x+\frac{3}{2}-\frac{17}{2x+6}|-\frac{x^3}{3}-\frac{1}{6}x-7-\frac{4}{x+3}|-\frac{x^3}{3}+x^2-\frac{17}{3}x+\frac{3}{2}-\frac{17}{x+3}|-\frac{x^3}{3}+x^2-\frac{1}{6}x-\frac{7}{3}|E
- Usa $-3$ en la división sintética. Incluye el cero del término cúbico. Los coeficientes son $-\frac{1}{3},0,-\frac{1}{6},-7,-4$.
- Baja $-\frac{1}{3}$. Al multiplicar por $-3$ y sumar obtienes primero $0+1=1$ y después $-\frac{1}{6}-3=-\frac{19}{6}$.
- Continúa con $-7+\frac{19}{2}=\frac{5}{2}$. El residuo es $-4-\frac{15}{2}=-\frac{23}{2}$.
- Para $x≠-3$ la división da $-\frac{x^3}{3}+x^2-\frac{19}{6}x+\frac{5}{2}-\frac{23}{2x+6}$.
! Las cuatro opciones de la hoja difieren del resultado. La clave impresa correspondería a un signo positivo en el término cuadrático. Aquí se conserva el signo negativo del enunciado.

# A|Radicales|Simplifica al máximo. Considera x > 0.
19|\sqrt[3]{8x^{17}}|2x^5\sqrt[3]{x^{12}}|2\sqrt[3]{x^{17}}|2x^5\sqrt[3]{x^2}|2x^5\sqrt[3]{x}|C
- Busca cubos perfectos. $8=2^3$ y $x^{17}=x^{15}x^2=(x^5)^3x^2$.
- Extrae los factores cuyo exponente es múltiplo de 3. $\sqrt[3]{(2x^5)^3x^2}=2x^5\sqrt[3]{x^2}$.
- La expresión $2\sqrt[3]{x^{17}}$ tiene el mismo valor, pero aún contiene un cubo perfecto. La consigna pide simplificar al máximo.

20|\sqrt[8]{16x^6}|\sqrt[6]{4x^3}|\sqrt[4]{4x^3}|\sqrt[4]{16x^3}|\sqrt[4]{4x^6}|B
- Reconoce que $16x^6=(4x^3)^2$.
- Como $x>0$, divide el exponente y el índice entre 2. $(4x^3)^{2/8}=(4x^3)^{1/4}$.
- Regresa a la notación radical. El resultado es $\sqrt[4]{4x^3}$.

21|\frac{\sqrt{x}}{5\sqrt[3]{x^2}}|\frac{1}{5\sqrt[3]{x}}|\frac{1}{5\sqrt{x}}|\frac{1}{5\sqrt{x^3}}|\frac{1}{5\sqrt[6]{x}}|D
- Convierte las raíces en potencias. $\sqrt{x}=x^{1/2}$ y $\sqrt[3]{x^2}=x^{2/3}$.
- Divide restando exponentes. $\frac{1}{2}-\frac{2}{3}=\frac{3-4}{6}=-\frac{1}{6}$.
- Conserva el 5 del denominador. $\frac{1}{5}x^{-1/6}=\frac{1}{5\sqrt[6]{x}}$.

22|\sqrt[5]{16x}(\sqrt[5]{-2x^4})|-2x|-32x^5|-32x|-32x^3|A
- Las raíces tienen el mismo índice. Multiplica sus radicandos para obtener $\sqrt[5]{(16x)(-2x^4)}$.
- El producto interior es $-32x^5=(-2x)^5$.
- Una raíz de índice impar conserva el signo. $\sqrt[5]{(-2x)^5}=-2x$.

23|2\sqrt[3]{54x}-8\sqrt[3]{16x}|-6\sqrt[3]{70x}|-10\sqrt[3]{38x}|-6\sqrt[3]{38x}|-10\sqrt[3]{2x}|D
- Separa los cubos perfectos. $54x=27(2x)$ y $16x=8(2x)$.
- Extrae el 3 y el 2 de sus respectivas raíces. Queda $2(3)\sqrt[3]{2x}-8(2)\sqrt[3]{2x}$.
- Resta los coeficientes del radical común. $(6-16)\sqrt[3]{2x}=-10\sqrt[3]{2x}$.

24|\sqrt[5]{\sqrt{32x^5}}|\sqrt[10]{2x}|\sqrt{2x}|\sqrt[5]{2x}|\sqrt{4x}|B
- Al anidar las raíces se multiplican sus índices. $5·2=10$, así que tienes $\sqrt[10]{32x^5}$.
- Observa que $32x^5=2^5x^5=(2x)^5$.
- Reduce el exponente. $(2x)^{5/10}=(2x)^{1/2}=\sqrt{2x}$.


# A|Productos notables|Desarrolla el producto notable.
25|(5a^{n+1}+3a^m)(3a^m-5a^{n+1})|9a^{m^2}-25a^{n+1}|9a^{2m}-25a^{2n+2}|15a^{mn+1}-15a^{mn+1}|6a^{2m}-25a^{2n+2}|B
- Ordena el primer factor como $3a^m+5a^{n+1}$. Ahora tienes dos binomios conjugados.
- Aplica $(u+v)(u-v)=u^2-v^2$ con $u=3a^m$ y $v=5a^{n+1}$.
- Al elevar cada potencia al cuadrado se duplican sus exponentes. $(3a^m)^2-(5a^{n+1})^2=9a^{2m}-25a^{2n+2}$.

26|(4ax^3-3a^5x)^2|16a^2x^6-24a^6x^4-9a^{10}x^2|16ax^6-24a^6x^4+9a^{10}x|16a^2x^5-24a^5x^3+9a^{10}x^2|16a^2x^6-24a^6x^4+9a^{10}x^2|D
- Usa $(u-v)^2=u^2-2uv+v^2$. Los cuadrados son $(4ax^3)^2=16a^2x^6$ y $(3a^5x)^2=9a^{10}x^2$.
- Calcula el término central. $-2(4ax^3)(3a^5x)=-24a^6x^4$.
- Suma los tres términos. $16a^2x^6-24a^6x^4+9a^{10}x^2$.

27|(-2x^3y^2-4xy^4)^3|-8x^9y^6-48x^7y^8-96x^5y^{10}-64x^3y^{12}|-8x^6y^5-48x^7y^8-96x^5y^{10}-64x^3y^{12}|8x^9y^6-48x^4y^6-96x^5y^{10}-64x^3y^{12}|-8x^9y^6+24x^7y^8-96x^5y^{10}-64x^3y^7|A
- Llama $u=2x^3y^2$ y $v=4xy^4$. Al sacar el signo menos, el cubo queda $-(u^3+3u^2v+3uv^2+v^3)$.
- Calcula los extremos. $u^3=8x^9y^6$ y $v^3=64x^3y^{12}$.
- Los términos centrales son $3u^2v=48x^7y^8$ y $3uv^2=96x^5y^{10}$. Aplica el signo menos a los cuatro.
- El resultado es $-8x^9y^6-48x^7y^8-96x^5y^{10}-64x^3y^{12}$.

# A|Factorización|Factoriza la expresión.
28|(m-n)^2+5(m-n)-24|-19(m-n)(m-n)|(m-n-3)(m-n-8)|(m-n-3)(m-n+8)|(m-n+3)(m-n-8)|C
- Sustituye $t=m-n$. Obtienes el trinomio $t^2+5t-24$.
- Busca dos números que sumen 5 y cuyo producto sea $-24$. Son $-3$ y $8$.
- Factoriza como $(t-3)(t+8)$ y sustituye de vuelta. Queda $(m-n-3)(m-n+8)$.

29|(5x)^2-9(5x)+8|(5x+4)(5x+2)|(5x-8)(5x-1)|(5x+1)(5x+8)|(5x-1)(5x+8)|B
- Toma $t=5x$ para escribir el trinomio como $t^2-9t+8$.
- Elige dos números cuyo producto sea 8 y cuya suma sea $-9$. Funcionan $-8$ y $-1$.
- Sustituye $t$ en $(t-8)(t-1)$ para obtener $(5x-8)(5x-1)$.

30|6x^2-11ax-10a^2|(2x+5a)(3x-2a)|(3x+10a)(2x-a)|(2x-2a)(3x-5a)|(2x-5a)(3x+2a)|D
- Busca dos números que multipliquen $6(-10)=-60$ y sumen $-11$. Usa 4 y $-15$.
- Descompón el término central y agrupa. $(6x^2+4ax)-(15ax+10a^2)$.
- Extrae factores comunes. $2x(3x+2a)-5a(3x+2a)=(2x-5a)(3x+2a)$.

31|27m^6+64n^9|(3m^2+4n^3)(9m^4-12m^2n^3+16n^6)|(3m^2+4n^3)(9m^4+60n^6)|(3m^2+8n^2)(9m^4-24m^2n^2+64n^4)|(3m^2+4n^3)(3m^3+4n^3)|A
- Identifica una suma de cubos, $(3m^2)^3+(4n^3)^3$.
- Aplica $u^3+v^3=(u+v)(u^2-uv+v^2)$. El producto de las bases es $12m^2n^3$.
- Sustituye los cuadrados y el producto para obtener $(3m^2+4n^3)(9m^4-12m^2n^3+16n^6)$.

32|3x^4-26x^2-9|(3x^2-3)(x^2+9)|(3x^2-3)(x^2+3)|(3x^2+1)(x-3)(x+3)|(3x^2+1)(x-3)(x-3)|C
- Usa $t=x^2$. El polinomio se convierte en $3t^2-26t-9$.
- Separa $-26t$ como $-27t+t$. Agrupa $3t(t-9)+(t-9)=(3t+1)(t-9)$.
- Recupera $x^2$ y factoriza la diferencia de cuadrados $x^2-9=(x-3)(x+3)$. El producto es $(3x^2+1)(x-3)(x+3)$.

33|25x^{10}-\frac{16y^6}{49a^2}|(5x^5-\frac{4y^3}{7a^2})(5x^5+\frac{4y^3}{7a^2})|(5x^5-\frac{4y^3}{7a})(5x^5+\frac{4y^3}{7a})|(5x^5-\frac{4y^3}{7a})(5x^5+\frac{4y^2}{7a})|(5x^5-\frac{4y^3}{7a})(5x^5-\frac{4y^3}{7a})|B
- El primer término es el cuadrado de $5x^5$. El segundo es el cuadrado de $\frac{4y^3}{7a}$, con $a≠0$.
- Aplica la identidad de diferencia de cuadrados, $u^2-v^2=(u-v)(u+v)$.
- Forma los binomios conjugados. $(5x^5-\frac{4y^3}{7a})(5x^5+\frac{4y^3}{7a})$.

34|4x^2-20xy+25y^2|(2x+4y)(2x-5y)|(2x-5y)(2x-5y)|(4x+5y)(x+5y)|(2x+4y)(2x+5y)|B
- Identifica los cuadrados de los extremos. $4x^2=(2x)^2$ y $25y^2=(5y)^2$.
- Verifica el término central. $-2(2x)(5y)=-20xy$.
- Se trata de un trinomio cuadrado perfecto. $(2x-5y)^2=(2x-5y)(2x-5y)$.

35|24ax^2y^3-18a^2xy^2+30x^3y^2|3xy^2(8axy-6a^2+9x^2)|6xy(4xy^2-3a^2y+5x^2y)|6axy^2(4xy-3a+5x^2)|6xy^2(4axy-3a^2+5x^2)|D
- El máximo común divisor de 24, 18 y 30 es 6. Las menores potencias comunes son $x$ y $y^2$. El tercer término carece de $a$.
- Divide cada término entre $6xy^2$. Los cocientes son $4axy$, $-3a^2$ y $5x^2$.
- Multiplica el factor común por el grupo de cocientes. $6xy^2(4axy-3a^2+5x^2)$.

36|2x^2-3xy-4x+6y|(x-2)(2x-3y)|(2x-2)(x-3y)|(2x-1)(x-6y)|(x+3)(2x+2y)|A
- Agrupa los dos primeros términos y los dos últimos. $(2x^2-3xy)+(-4x+6y)$.
- Extrae $x$ del primer grupo y $-2$ del segundo. $x(2x-3y)-2(2x-3y)$.
- El binomio común es $2x-3y$. La factorización queda $(x-2)(2x-3y)$.

37|(x+2)(x-1)-(x-3)(x-1)|(x-1)(x-5)|(x-1)(x+1)|5(x-1)|(x-1)(x-1)|C
- Ambos productos contienen el factor $x-1$. Sácalo para obtener $(x-1)[(x+2)-(x-3)]$.
- Distribuye la resta. $x+2-x+3=5$.
- Multiplica por el factor que reservaste. El resultado es $5(x-1)$.

38|3-x^2+2abx^2-6ab|(x^2-2)(3ab-1)|(x^2-3)(2ab-1)|(x^2+3)(2ab-1)|(x^2-3)(2ab+1)|B
- Agrupa $3-x^2$ y $2abx^2-6ab$.
- Escribe el primer grupo como $-(x^2-3)$ y el segundo como $2ab(x^2-3)$.
- Extrae el binomio común $x^2-3$. El otro factor es $-1+2ab$, de modo que queda $(x^2-3)(2ab-1)$.

# A|Fracciones algebraicas|Simplifica la fracción algebraica.
39|\frac{2x^2+x-3}{x^2-1}|\frac{2x+1}{x-1}|\frac{2x+3}{x-1}|\frac{2x-3}{x+1}|\frac{2x+3}{x+1}|D
- Factoriza el numerador. $2x^2+3x-2x-3=(2x+3)(x-1)$.
- Usa la diferencia de cuadrados en el denominador. $x^2-1=(x-1)(x+1)$.
- Cancela el factor común $x-1$. Obtienes $\frac{2x+3}{x+1}$, manteniendo las restricciones $x≠1$ y $x≠-1$.

40|\frac{3x^4-11x^2-4}{6x^4-x^2-1}|\frac{x^2-4}{2x^2-1}|\frac{x^2-2}{3x^2-1}|\frac{x^2-4}{3x^2-1}|\frac{x^2-4}{2x^2+1}|A
- Usa $t=x^2$. El numerador es $3t^2-11t-4=(3t+1)(t-4)$.
- Factoriza el denominador como $6t^2-t-1=(3t+1)(2t-1)$.
- Cancela $3t+1$ y sustituye $t=x^2$. Queda $\frac{x^2-4}{2x^2-1}$, con $x^2≠\frac{1}{2}$ en los reales.

41|\frac{7x^2}{20}-\frac{x^2}{12}-x^2|\frac{5x^2}{8}|-\frac{8x^2}{15}|-\frac{11x^2}{15}|\frac{5x^2}{32}|C
- Extrae $x^2$ y calcula $\frac{7}{20}-\frac{1}{12}-1$.
- El mínimo común múltiplo de 20 y 12 es 60. La resta es $\frac{21-5-60}{60}=-\frac{44}{60}$.
- Simplifica entre 4 e incorpora $x^2$. El resultado es $-\frac{11x^2}{15}$.

42|\frac{x}{x+3}+\frac{2}{x-2}|\frac{2x}{x+1}|\frac{x^2+6}{(x+3)(x-2)}|\frac{x+2}{(x+3)(x-2)}|\frac{x^2-6}{(x+3)(x-2)}|B
- Usa el denominador común $(x+3)(x-2)$. Excluye $x=-3$ y $x=2$.
- Multiplica cada numerador por el factor que le falta. $x(x-2)+2(x+3)=x^2-2x+2x+6$.
- Los términos lineales se cancelan. El resultado es $\frac{x^2+6}{(x+3)(x-2)}$.

43|\frac{2a}{a^2-1}-\frac{a}{a+1}|\frac{a}{a^2-1}|\frac{2a^2}{a^2-1}|\frac{3a-a^2}{(a+1)^2}|\frac{3a-a^2}{a^2-1}|D
- Factoriza $a^2-1=(a-1)(a+1)$, donde $a≠±1$.
- Multiplica arriba y abajo la segunda fracción por $a-1$. Ahora el numerador de la resta es $2a-a(a-1)$.
- Distribuye el signo menos y simplifica. $2a-a^2+a=3a-a^2$. La fracción queda $\frac{3a-a^2}{a^2-1}$.

44|\frac{x-4a}{2ax}+\frac{x-2}{5x^2}+\frac{1}{10x}|\frac{5x^2-17ax-4a}{10ax^2}|\frac{5x^2-23ax}{20ax^2}|\frac{2x^2-6a}{17ax^2}|\frac{5x^2-20ax}{10ax^2}|A
- El denominador común es $10ax^2$, con $a≠0$ y $x≠0$. Los factores que faltan son $5x$, $2a$ y $ax$.
- Combina los numeradores. $5x(x-4a)+2a(x-2)+ax$.
- Expande y suma. $5x^2-20ax+2ax-4a+ax=5x^2-17ax-4a$. Divide entre el denominador común para obtener $\frac{5x^2-17ax-4a}{10ax^2}$.

45|\frac{x^{-2}-\frac{1}{4}}{\frac{1}{x}-\frac{1}{2}}|\frac{x-2}{2-x}|\frac{x+2}{4x^2}|\frac{x+2}{2x}|\frac{x-2}{x+2}|C
- Escribe $x^{-2}=(1/x)^2$. El numerador es una diferencia de cuadrados, $(\frac{1}{x}-\frac{1}{2})(\frac{1}{x}+\frac{1}{2})$.
- Cancela el primer factor con el denominador. La expresión inicial exige $x≠0$ y $x≠2$.
- Suma las fracciones restantes. $\frac{1}{x}+\frac{1}{2}=\frac{2+x}{2x}$.

# A|Ecuaciones lineales|Resuelve la ecuación.
46|3x(x-1)-(x+3)(3x-2)=26|x=2|x=-2|x=\frac{10}{7}|x=1|B
- Desarrolla los productos. $3x(x-1)=3x^2-3x$ y $(x+3)(3x-2)=3x^2+7x-6$.
- Resta el segundo producto completo. $3x^2-3x-3x^2-7x+6=26$.
- Al reducir queda $-10x+6=26$. Resta 6 y divide entre $-10$ para obtener $x=-2$.

47|\frac{3x}{2}+\frac{1}{6}=\frac{2x}{3}-\frac{2}{3}|x=\frac{5}{6}|x=1|x=\frac{3}{5}|x=-1|D
- Multiplica toda la ecuación por 6 para eliminar los denominadores. Obtienes $9x+1=4x-4$.
- Resta $4x$ y después 1 a ambos lados. Queda $5x=-5$.
- Divide entre 5 para obtener $x=-1$.

48|\frac{2x}{3}-8=\frac{x-5}{4}|x=\frac{81}{5}|x=81|x=-\frac{81}{3}|x=\frac{111}{5}|A
- Multiplica por 12. Queda $8x-96=3(x-5)$.
- Distribuye el 3. Resta $3x$ y suma 96 en ambos lados para obtener $5x=96-15=81$.
- Divide entre 5. $x=\frac{81}{5}$.

49|\frac{x+2}{x+4}=\frac{5}{6}|x=32|x=18|x=8|x=\frac{8}{11}|C
- El denominador exige $x≠-4$. Multiplica en cruz para obtener $6(x+2)=5(x+4)$.
- Desarrolla los paréntesis. $6x+12=5x+20$, de donde $x=20-12=8$.
- Comprueba el valor. $\frac{8+2}{8+4}=\frac{10}{12}=\frac{5}{6}$.

50|\frac{2x}{x+2}-\frac{5}{x-1}=\frac{2x^2-3}{x^2+x-2}|x=\frac{13}{7}|x=-1|x=1|x=\frac{7}{3}|B
- Factoriza $x^2+x-2=(x+2)(x-1)$. Excluye $x=-2$ y $x=1$.
- Multiplica todo por el denominador común. $2x(x-1)-5(x+2)=2x^2-3$.
- Al expandir se cancelan los cuadrados y queda $-7x-10=-3$. Suma 10 y divide entre $-7$. La solución es $x=-1$.

51|\frac{3x}{6x^2-7x-3}-\frac{x-2}{2x^2-5x+3}=\frac{3}{3x^2-2x-1}|x=\frac{7}{4}|x=-\frac{9}{4}|x=\frac{11}{10}|x=\frac{11}{4}|D
- Factoriza los denominadores en orden. Obtienes $(3x+1)(2x-3)$, $(2x-3)(x-1)$ y $(3x+1)(x-1)$.
- Excluye $-\frac{1}{3}$, $\frac{3}{2}$ y $1$. Multiplica por $(3x+1)(2x-3)(x-1)$ para quitar los denominadores.
- La ecuación queda $3x(x-1)-(x-2)(3x+1)=3(2x-3)$. Al expandir, $3x^2-3x-3x^2+5x+2=6x-9$.
- Resuelve $2x+2=6x-9$. Resulta $4x=11$ y por tanto $x=\frac{11}{4}$, un valor permitido.

52|\sqrt[3]{x}+2=5|x=27|x=4|x=9|x=3|A
- Resta 2 en ambos lados para aislar la raíz. $\sqrt[3]{x}=3$.
- Eleva ambos miembros al cubo. $x=3^3=27$.
- Comprueba que $\sqrt[3]{27}+2=3+2=5$.

# A|Ecuaciones cuadráticas|Encuentra las dos raíces de la ecuación.
53|x^2-5x+6=0|x_1=-2,x_2=-3|x_1=\frac{11}{4},x_2=\frac{9}{4}|x_1=3,x_2=2|x_1=4,x_2=2|C
- Busca dos números con suma $-5$ y producto 6. Son $-3$ y $-2$.
- Escribe la ecuación como $(x-3)(x-2)=0$.
- Un producto es cero si alguno de sus factores es cero. Las raíces son $x_1=3$ y $x_2=2$.

54|2x^2+8x+4=0|x_1=-2+\sqrt{2},x_2=-2-\sqrt{2}|x_1=4,x_2=-2|x_1=2,x_2=-4|x_1=2+\sqrt{2},x_2=2-\sqrt{2}|A
- Divide la ecuación entre 2 para obtener $x^2+4x+2=0$.
- Completa el cuadrado. Pasa el 2 al otro lado y suma 4 a ambos miembros. $x^2+4x+4=2$, de modo que $(x+2)^2=2$.
- Toma ambas raíces cuadradas. $x+2=±\sqrt{2}$, por lo que $x=-2±\sqrt{2}$.

55|5x^2+13x+6=0|x_1=2,x_2=\frac{3}{5}|x_1=-2,x_2=3|x_1=\frac{13}{10},x_2=\frac{7}{10}|x_1=-2,x_2=-\frac{3}{5}|D
- Separa el término central en $10x+3x$. Así se obtiene $5x^2+10x+3x+6=0$.
- Agrupa para llegar a $5x(x+2)+3(x+2)=0$, es decir, $(5x+3)(x+2)=0$.
- Iguala cada factor a cero. $x+2=0$ da $x=-2$ y $5x+3=0$ da $x=-\frac{3}{5}$.

# A|Sistemas de ecuaciones|Resuelve el sistema de ecuaciones.
56|3x+2y-12=0;5x-3y-1=0|x=2,y=4|x=2,y=3|x=-2,y=-3|x=-3,y=5|B
- Pasa las constantes al otro miembro. $3x+2y=12$ y $5x-3y=1$.
- Multiplica la primera ecuación por 3 y la segunda por 2. Suma $9x+6y=36$ y $10x-6y=2$ para obtener $19x=38$.
- Despeja $x=2$ y sustituye en la primera ecuación. $6+2y=12$ implica $y=3$.

57|2x-2(y+7)=2;4(x+6)+2y=26|x=3,y=-5|x=2,y=5|x=9,y=-5|x=3,y=5|A
- Desarrolla los paréntesis. $2x-2y-14=2$ y $4x+24+2y=26$.
- Pasa las constantes y divide ambas ecuaciones entre 2. Obtienes $x-y=8$ y $2x+y=1$.
- Suma las ecuaciones. $3x=9$, por lo que $x=3$. Sustituye en $3-y=8$ para obtener $y=-5$.

58|x-y+5z=40;5x+10y-5z=35;-x+2y+2z=21|x=5,y=4,z=6|x=3,y=5,z=2|x=5,y=5,z=8|x=5,y=11,z=2|C
- Suma la primera y la tercera ecuación para eliminar $x$. Obtienes $y+7z=61$.
- Divide la segunda ecuación entre 5. Resulta $x+2y-z=7$. Resta la primera ecuación y divide entre 3 para obtener $y-2z=-11$.
- Resta esta última relación de $y+7z=61$. Así, $9z=72$ y $z=8$.
- Sustituye para hallar $y=61-7(8)=5$. La primera ecuación da $x-5+40=40$, de donde $x=5$.

# A|Logaritmos|Resuelve la ecuación logarítmica.
59|\log_2 16=y|y=32|y=4|y=14|y=8|B
- El logaritmo indica el exponente al que debes elevar la base para obtener el argumento.
- Escribe la igualdad en forma exponencial. $2^y=16$.
- Como $2·2·2·2=16$, el exponente es $y=4$.

60|\log_{b^{5/6}} b^{1/2}=x|x=\frac{3}{4}|x=\frac{5}{12}|x=\frac{5}{3}|x=\frac{3}{5}|D
- Con $b>0$ y $b≠1$, pasa a la forma exponencial. $(b^{5/6})^x=b^{1/2}$.
- Multiplica los exponentes e iguala los de la misma base. $\frac{5x}{6}=\frac{1}{2}$.
- Multiplica por $\frac{6}{5}$. Obtienes $x=\frac{1}{2}·\frac{6}{5}=\frac{3}{5}$.

61|\log_8(x-6)+\log_8(x+6)=2|x=10|x=12|x=4|x=6|A
- Los dos argumentos deben ser positivos. Por tanto, $x>6$.
- Suma los logaritmos usando el producto de sus argumentos. $\log_8[(x-6)(x+6)]=2$.
- Convierte a forma exponencial. $x^2-36=8^2=64$, por lo que $x^2=100$.
- De las raíces $10$ y $-10$, únicamente $x=10$ cumple $x>6$.

62|\log_5(2x)-\log_5(x+5)=0|x=7|x=\frac{5}{2}|x=5|x=3|C
- Ambos argumentos son positivos si $x>0$. Aplica la regla del cociente. $\log_5(\frac{2x}{x+5})=0$.
- Como $5^0=1$, se cumple $\frac{2x}{x+5}=1$.
- Resuelve $2x=x+5$. Obtienes $x=5$ y los dos argumentos valen 10.

63|\log_3(2x)-\log_3(x+5)=0|x=\frac{2}{5}|x=5|x=3|x=7|B
- La ecuación exige $x>0$. Pasa el segundo logaritmo a la derecha. $\log_3(2x)=\log_3(x+5)$.
- La función logarítmica de base 3 es creciente. Si los logaritmos son iguales, sus argumentos también lo son. $2x=x+5$.
- Resta $x$ para obtener $x=5$. Sustituir da $\log_3 10-\log_3 10=0$.

64|3\log x+2\log 2=\log 32|x=7|x=5|x=8|x=2|D
- Para $x>0$, usa la regla de la potencia. $3\log x=\log(x^3)$ y $2\log 2=\log 4$.
- Convierte la suma en el logaritmo del producto. $\log(4x^3)=\log 32$.
- Iguala argumentos y divide entre 4. $4x^3=32$ implica $x^3=8$, así que $x=2$.

65|\log_{12}(x-5)+\log_{12}(x-5)=2|x=17|x=8|x=10|x=6|A
- El argumento exige $x>5$. Como el mismo término aparece dos veces, escribe $2\log_{12}(x-5)=2$.
- Divide entre 2 para obtener $\log_{12}(x-5)=1$.
- Pasa a la forma exponencial. $x-5=12^1=12$, así que $x=17$.
`,
String.raw`
# G|Ángulos|Determina el valor del ángulo α en grados.
1|@g1|120°|160°|140°|100°|C
- En C, el ángulo interior y el exterior de $120°$ forman una recta. El interior mide $180°-120°=60°$.
- Los ángulos interiores del triángulo suman $180°$. El ángulo interior en A mide $180°-80°-60°=40°$.
- El ángulo exterior $α$ es suplementario del interior en A. Por tanto, $α=180°-40°=140°$.

2|@g2|95°|65°|70°|100°|B
- Los tres ángulos contiguos forman un ángulo llano. Plantea $80°+(5x+40°)+(3x+20°)=180°$.
- Reduce la ecuación. $8x+140°=180°$ implica $8x=40°$ y $x=5°$.
- Sustituye en el ángulo central. $α=5(5°)+40°=65°$.

3|@g3|80°|50°|40°|60°|D
- El ángulo exterior del triángulo mide lo mismo que la suma de los dos interiores no adyacentes. $5x+20°=2x+4x$.
- Despeja $x$ de $5x+20°=6x$. Así, $x=20°$ y el exterior mide $5(20°)+20°=120°$.
- El ángulo buscado completa la recta. $α=180°-120°=60°$.

# G|Triángulos|Determina el valor de x.
4|@g4|9\,\mathrm{m}|12\,\mathrm{m}|11\,\mathrm{m}|10.9\,\mathrm{m}|D
- Las flechas indican lados paralelos. El triángulo pequeño y el grande son semejantes. El lado izquierdo completo mide $8+3=11$ m.
- Compara lados correspondientes. $\frac{x}{15}=\frac{8}{11}$.
- Multiplica por 15. $x=\frac{120}{11}≈10.909$ m. A una décima corresponde 10.9 m.

5|@g5|3.5\,\mathrm{m}|2.6\,\mathrm{m}|2\,\mathrm{m}|3\,\mathrm{m}|B
- La paralela a la base divide ambos lados en segmentos proporcionales. Relaciona los segmentos superiores con los inferiores, $\frac{x}{2}=\frac{8}{6}$.
- Despeja $x=\frac{2·8}{6}=\frac{8}{3}$ m.
- El valor es $2.666…$ m. De las opciones impresas, 2.6 m es la más cercana.
! La hoja trunca a una décima. Si redondeas a una décima, obtienes 2.7 m.

6|@g6|24.52\,\mathrm{m}|19.2\,\mathrm{m}|25.33\,\mathrm{m}|22\,\mathrm{m}|C
- Llama $h$ a la altura punteada. En el triángulo rectángulo de la derecha, $h^2=25^2-8^2=561$.
- El tramo superior izquierdo mide $17-8=9$ m. Aplica Pitágoras en el triángulo de la izquierda. $x^2=9^2+h^2=81+561=642$.
- Toma la raíz positiva. $x=\sqrt{642}≈25.3377$ m. La opción más cercana es 25.33 m.
! La hoja conserva dos decimales por truncamiento. El valor redondeado a centésimas es 25.34 m.

7|@g7|40.38\,\mathrm{m}|45\,\mathrm{m}|35.4\,\mathrm{m}|42.5\,\mathrm{m}|A
- Las dos hipotenusas paralelas forman triángulos semejantes. La base mayor mide $15+5=20$ m y la menor mide 15 m.
- La razón de semejanza es $\frac{15}{20}=\frac{3}{4}$. La altura menor mide $50·\frac{3}{4}=37.5$ m.
- Por Pitágoras, $x=\sqrt{37.5^2+15^2}≈40.3887$ m. La opción más cercana es 40.38 m.
! La hoja trunca a centésimas. Si redondeas, obtienes 40.39 m.

# G|Trigonometría|Calcula el valor de x.
8|@g8|8.1\,\mathrm{m}|6.5\,\mathrm{m}|6.9\,\mathrm{m}|7.62\,\mathrm{m}|D
- Imagina una horizontal desde el extremo superior del segmento de 4 m hasta el lado izquierdo. El triángulo que se forma tiene base 10 m y altura $x-4$.
- Con la calculadora en grados, usa la tangente del ángulo de $20°$. $\tan(20°)=\frac{x-4}{10}$.
- Despeja $x=4+10\tan(20°)≈7.6397$ m. La opción disponible más cercana es 7.62 m.
! El cálculo redondeado da 7.64 m. La hoja ofrece 7.62 m, con una diferencia aproximada de 2 cm.

9|@g9|15.1\,\mathrm{m}|14.3\,\mathrm{m}|16\,\mathrm{m}|15\,\mathrm{m}|B
- En un triángulo isósceles, la altura desde el vértice divide por la mitad la base y el ángulo superior. Obtienes $15.8/2=7.9$ m y $67°/2=33.5°$.
- En uno de los triángulos rectángulos, $x$ es la hipotenusa. Por ello $\sin(33.5°)=\frac{7.9}{x}$.
- Despeja $x=\frac{7.9}{\sin(33.5°)}≈14.313$ m. A una décima son 14.3 m.

10|@g10|x=7.1\,\mathrm{m}|x=6\,\mathrm{m}|x=6.51\,\mathrm{m}|x=5.9\,\mathrm{m}|C
- El lado de 10 m está frente al ángulo de $120°$. Usa la ley de cosenos. $10^2=5^2+x^2-2(5)x\cos(120°)$.
- Como $\cos(120°)=-\frac{1}{2}$, resulta $100=25+x^2+5x$. Ordena $x^2+5x-75=0$.
- Aplica la fórmula general. $x=\frac{-5±\sqrt{325}}{2}$. Descarta la raíz negativa porque se trata de una longitud.
- La raíz positiva da $x≈6.5139$ m, que se redondea a 6.51 m.

11|@g11|x=14.7\,\mathrm{m}|x=16\,\mathrm{m}|x=15.6\,\mathrm{m}|x=13.9\,\mathrm{m}|A
- Los lados de 10 m y 20 m forman el ángulo de $45°$. El lado opuesto es $x$.
- Aplica la ley de cosenos. $x^2=20^2+10^2-2(20)(10)\cos(45°)$.
- Sustituye $\cos(45°)=\frac{\sqrt{2}}{2}$. Así, $x=\sqrt{500-200\sqrt{2}}≈14.736$ m, o 14.7 m a una décima.

12|@g12|x=9.4\,\mathrm{m}|x=8.7\,\mathrm{m}|x=9.12\,\mathrm{m}|x=8.15\,\mathrm{m}|D
- El ángulo faltante mide $180°-60°-70°=50°$.
- El lado $x$ está frente a $50°$ y el de 10 m está frente a $70°$. La ley de senos da $\frac{x}{\sin(50°)}=\frac{10}{\sin(70°)}$.
- Despeja $x=\frac{10\sin(50°)}{\sin(70°)}≈8.1521$ m. A centésimas son 8.15 m.

# G|Trigonometría|Determina el valor del ángulo α.
13|@g13|α=25°|α=27.12°|α=30°|α=28.5°|B
- El ángulo $α$ está entre los lados de 20 m y 10 m. El lado opuesto mide 12 m.
- Despeja el coseno en la ley de cosenos. $\cos(α)=\frac{20^2+10^2-12^2}{2(20)(10)}=\frac{356}{400}=0.89$.
- Aplica el coseno inverso en grados. $α=\arccos(0.89)≈27.1268°$. La opción más cercana es $27.12°$.
! La opción de la hoja trunca a centésimas. El ángulo redondeado es $27.13°$.

# G|Cálculo de áreas|Determinar el área del paralelogramo mostrado en la figura. Selecciona la respuesta correcta.
14|@g14|A=120\,\mathrm{cm}^2|A=93.7\,\mathrm{cm}^2|A=70.53\,\mathrm{cm}^2|A=80.4\,\mathrm{cm}^2|C
- La altura del paralelogramo es la componente perpendicular del lado de 10 cm. $h=10\sin(36°)≈5.87785$ cm.
- Multiplica la base por la altura. $A=12·10\sin(36°)≈70.5342$ cm².
- Redondeando a centésimas, $A=70.53$ cm².

# G|Cálculo de áreas|De la siguiente figura, determinar los valores de A₁, A₂ y A₃.
15|@g15|A_1=390\,\mathrm{cm}^2,A_2=520\,\mathrm{cm}^2,A_3=520\,\mathrm{cm}^2|A_1=520\,\mathrm{cm}^2,A_2=260\,\mathrm{cm}^2,A_3=390\,\mathrm{cm}^2|A_1=780\,\mathrm{cm}^2,A_2=520\,\mathrm{cm}^2,A_3=720\,\mathrm{cm}^2|A_1=520\,\mathrm{cm}^2,A_2=260\,\mathrm{cm}^2,A_3=520\,\mathrm{cm}^2|B
- De acuerdo con la simetría del dibujo, la altura del rectángulo es $13+13=26$ cm. La diagonal horizontal del rombo mide $60-20=40$ cm.
- El área del rombo es $A_1=\frac{40·26}{2}=520$ cm².
- La base superior del triángulo mide 40 cm y su altura es 13 cm. $A_2=\frac{40·13}{2}=260$ cm².
- La región A₃ es un trapecio con lados paralelos de 13 y 26 cm, separados 20 cm. $A_3=\frac{(13+26)·20}{2}=390$ cm².
! Se interpreta la figura como un rombo centrado en altura, y el segmento de 20 cm como el ancho del trapecio, tal como sugiere la hoja.

# G|Cálculo de áreas|De la siguiente figura, determinar la longitud de la banda y el área de cada polea. Considerar π = 3.1416.
16|@g16|L=5\,\mathrm{m},A=1.5\,\mathrm{m}^2|L=4\,\mathrm{m},A=0.78\,\mathrm{m}^2|L=5\,\mathrm{m},A=1\,\mathrm{m}^2|L=7.14\,\mathrm{m},A=0.78\,\mathrm{m}^2|D
- Convierte el radio de cada polea: $50\,\mathrm{cm}=0.5\,\mathrm{m}$. La banda tiene dos tramos rectos de 2 m y dos semicircunferencias, equivalentes a una circunferencia completa.
- Calcula la longitud: $L=2(2)+2π(0.5)=7.1416$ m, es decir, 7.14 m.
- El área de cada polea es $A=π(0.5)^2=0.7854$ m².
- La opción impresa utiliza 0.78 m² y 7.14 m; es la que corresponde.
! La hoja trunca el área a 0.78 m². Si redondeas a centésimas, obtienes 0.79 m².
`];

