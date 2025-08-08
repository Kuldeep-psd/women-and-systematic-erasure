<section>
  <div>
    <div id="observablehq-c5-5bb840c9"></div>

    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/@observablehq/inspector@5/dist/inspector.css"
    />
    <script type="module">
      import {
        Runtime,
        Inspector,
      } from "https://cdn.jsdelivr.net/npm/@observablehq/runtime@5/dist/runtime.js";
      import define from "https://api.observablehq.com/d/db4326f9ccfbff31@181.js?v=4";
      new Runtime().module(define, (name) => {
        if (name === "c5")
          return new Inspector(
            document.querySelector("#observablehq-c5-5bb840c9"),
          );
      });
    </script>
  </div>

</section>
