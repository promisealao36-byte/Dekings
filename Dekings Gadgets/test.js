<div class="card ${product.category}" id="${cardId}">

        <div class="card-front">
          <img src="${product.image}" alt="${product.name}" />
          <h3>${product.name}</h3>
          <p style="font-size:12px; color:#888; margin-bottom:4px;">${product.condition}</p>
          <p class="price">₦${Number(product.price).toLocaleString()}</p>

          <select class="qty-select" id="qty-${product.id}" style="
            width: 20%;
            padding:8px;
            border: 1.5px solid #d0deff;
            border-radius: 8px;
            margin-bottom: 10px;
            font-size: 13px;
            color: #1a3c8f;
            background: #f0f4ff;
            cursor: pointer;
          ">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>

          <div class="Damn">
            <div class="allonsy" onclick="flipCard('${cardId}')" style="
          text-align: center;
          ">Specs</div>
            <button id="buy-btn-${product.id}" onclick="addToCart(${product.id})" style="
          text-align: center;
          ">Add to Cart</button>
          </div>
        </div>

        <div class="card-back">
          <h3>${product.specs.Name}</h3>
          <br />
          <ul style="list-style:none; padding:0; text-align:left;">
            <li>• <strong>Chip:</strong> ${product.specs.Chip || "N/A"}</li>
            <li>• <strong>RAM:</strong> ${product.specs.RAM || "N/A"}</li>
            <li>• <strong>Storage:</strong> ${product.specs.Storage || "N/A"}</li>
            <li>• <strong>Display:</strong> ${product.specs.Display || "N/A"}</li>
            <li>• <strong>Back Camera:</strong> ${product.specs.BackCamera || product.specs.Camera || "N/A"}</li>
            <li>• <strong>Front Camera:</strong> ${product.specs.FrontCamera || "N/A"}</li>
            <li>• <strong>Battery:</strong> ${product.specs.Battery || "N/A"}</li>
            <li>• <strong>OS:</strong> ${product.specs.OS || "N/A"}</li>
            <li>• <strong>Connectivity:</strong> ${product.specs.Connectivity || "N/A"}</li>
            <li>• <strong>Other:</strong> ${product.specs.OtherFeatures || "N/A"}</li>
          </ul>
          <br />
          <div class="btn-back" onclick="flipCard('${cardId}')" style="
          text-align: center;
          ">← Back</div>
        </div>
    
      </div>