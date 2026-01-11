class GardenPlot extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        /* THE WRAPPER */
        .plot-wrapper {
          position: relative;
          /* Ensure grass doesn't cause horizontal scrollbar issues */
          overflow: visible; 
        }

        /* THE GRASS */
        .plot-wrapper::before {
          content: '';
          /* Adjust path if necessary, or use an absolute path */
          background-image: url('/img/grass.png');
          background-repeat: repeat-x;
          height: 80px;
          width: 100%;
          position: absolute;
          top: -35px;
          z-index: -1;
          pointer-events: none; /* Let clicks pass through the grass */
        }

        /* THE DIRT CONTENT */
        .plot-content {
          position: relative;
          background-color: rgb(65, 45, 30);
          background-clip: padding-box;
          
          border-style: solid;
          border-color: transparent;
          border-width: 20px 0 20px 0;
          
          border-image-source: url('/img/dirt.png');
          border-image-slice: 20 0 20 0 fill;
          border-image-repeat: repeat;
          
          clip-path: inset(0 round 40px);
        }

        /* THE SHADOW BOX (Inner Content) */
        .plot-shadow {
          color: white;
          text-align: center;
          background-color: rgba(0, 0, 0, 0.383);
          margin: 10px 20px;
          border-radius: 10px;
          padding: 1em;
        }
      </style>

      <div class="plot-wrapper">
        <div class="plot-content">
          <div class="plot-shadow">
            <slot></slot>
          </div>
        </div>
      </div>
    `;
  }
}

// Register the custom element
customElements.define('garden-plot', GardenPlot);