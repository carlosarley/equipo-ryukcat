# Propuestas de herramientas - diciembre 2026 (revision mensual)

Solo propuestas: nada instalado. El usuario decide. Verificado en GitHub el 7-dic-2026 (algunas fechas sin año verificado).

| # | Herramienta | Para | Que aporta | Licencia | Notas y riesgo |
|---|---|---|---|---|---|
| 1 | Betterleaks (sucesor de Gitleaks) | pentester | Buscar secretos en codigo e historial de git | MIT | Gitleaks quedo en modo solo parches; Betterleaks es de los mismos autores pero nuevo (ultima vista: pre-release 2.0.0-rc): confirmar version estable. |
| 2 | Semgrep (motor libre) | pentester, revisor | Analisis estatico de codigo inseguro | LGPL-2.1 | Uso local sin cuenta; reglas Pro piden cuenta; usar --metrics=off. Comparar con claude-security antes. |
| 3 | osv-scanner | pentester, implementador | Dependencias con vulnerabilidades conocidas | Apache-2.0 | CLI sin claves; complementa npm audit (tambien Gradle/Kotlin, PHP). |
| 4 | Nuclei | pentester | Chequeos web conocidos (solo local/staging) | MIT | Descarga plantillas al actualizar: fijar version de plantillas. Usar solo contra nuestros dominios. |
| 5 | AccessLint skills | tester, disenador | Auditoria y arreglo de accesibilidad WCAG | MIT | Pocas estrellas (~129); lo local no pide cuenta. |
| 6 | Maestro | tester | Pruebas E2E en apps moviles (Android/iOS), con MCP para Claude Code | Apache-2.0 | Muy util para Tode, Cario, DinoTask, Clase al Volante. Requiere Java 17+ y emulador; instalar en la compu de Carlos. |
| 7 | motion-graphics-skills (charlie947) | animador, guionista | Skills de brief y prompt de motion | MIT | Solapa con hyperframes y nuestras plantillas: usar solo motion-brief-writer y motion-prompt-writer. |
| 8 | claude-marketing (thatrebeccarae) | seo, creativo, analista | SEO tecnico, llms.txt, schema | MIT | Mucho solape con lo instalado: solo 2-3 skills concretas si hacen falta. |

Recomendacion del director: 1, 3 y 6 primero (seguridad y pruebas moviles son los huecos mas grandes); 2 si claude-security no alcanza; 5 cuando se audite accesibilidad. 7 y 8 no hacen falta por ahora.
Descartados: Trail of Bits skills y SecOpsAgentKit (licencia CC-BY-SA), Deque axe (pide suscripcion de pago), iArt motion (MCP de pago), trufflehog (licencia sin verificar).
