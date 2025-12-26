


    const dados = [
      { mes: 'Jan', valor: 45 },
      { mes: 'Fev', valor: 60 },
      { mes: 'Mar', valor: 75 },
      { mes: 'Abr', valor: 50 },
      { mes: 'Mai', valor: 90 },
      { mes: 'Jun', valor: 100 }
    ];

    // Define margens e dimensões
    const largura = 600;
    const altura = 400;
    const margem = { top: 30, right: 30, bottom: 40, left: 50 };

    // Cria o SVG dentro da div
    const svg = d3.select("#grafico")
      .append("svg")
      .attr("width", largura)
      .attr("height", altura);

    // Escalas
    const x = d3.scaleBand()
      .domain(dados.map(d => d.mes))
      .range([margem.left, largura - margem.right])
      .padding(0.2);

    const y = d3.scaleLinear()
      .domain([0, d3.max(dados, d => d.valor)])
      .nice()
      .range([altura - margem.bottom, margem.top]);

    // Eixos
    svg.append("g")
      .attr("transform", `translate(0,${altura - margem.bottom})`)
      .call(d3.axisBottom(x));

    svg.append("g")
      .attr("transform", `translate(${margem.left},0)`)
      .call(d3.axisLeft(y));

    // Barras
    svg.selectAll(".barra")
      .data(dados)
      .enter()
      .append("rect")
      .attr("class", "barra")
      .attr("x", d => x(d.mes))
      .attr("y", d => y(d.valor))
      .attr("width", x.bandwidth())
      .attr("height", d => altura - margem.bottom - y(d.valor))
      .attr("fill", "#4f46e5") // azul-violeta bonito
      .attr("rx", 6);

    // Rótulos de valor
    svg.selectAll(".rotulo")
      .data(dados)
      .enter()
      .append("text")
      .attr("x", d => x(d.mes) + x.bandwidth() / 2)
      .attr("y", d => y(d.valor) - 5)
      .attr("text-anchor", "middle")
      .style("fill", "#333")
      .style("font-size", "14px")
      .text(d => d.valor);