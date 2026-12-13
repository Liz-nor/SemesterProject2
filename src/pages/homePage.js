import { setupPagination } from '../components/pagination.js';
import { searchBar } from '../components/searchBar.js';
import { fetchAllListings } from '../services/listingsApi.js';
import { setupHomeControls } from '../components/homeControls.js';
import { filtersDropdown } from '../components/tagFilter.js';
import { requireLogin } from '../utils/authGuard.js';

export async function homePage() {
  const app = document.getElementById('app');

  app.innerHTML = `
    <div class="container d-flex flex-column flex-md-row align-items-md-center gap-3 mb-4">
      <div class="d-flex gap-3 align-items-center">
      <div class="dropdown home-filter" id="categoryDropdown">
        <button class="btn btn-secondary w-100" data-bs-toggle="dropdown" data-bs-target="#menu">☰Categories
          </button>
          <div class="dropdown-menu" tabindex="-1" id="menu">
            <div class="dropdown-header d-flex justify-content-between align-items-center">
              <button type="button" class="btn-close" data-bs-dismiss="dropdown"></button>
            </div>

            <div class="dropdown-body">
            <div class="m-3" id="tagCheckboxContainer"></div>
            </div>
          </div>
      </div>
      <select id="sortOptions" class="btn btn-secondary form-select home-filter">
      <option value="newest">Newest</option>
      <option value="endingSoon">Ending Soon</option>
    </select>
      </div>
      <div class="d-flex gap-3 align-items-center flex-grow-1">
        <div id="searchBarContainer" class="flex-grow-1"></div>
        <button id="sellButton" class="btn btn-accent">SELL</button>
      </div>
    </div>

    

    <section class="container mt-4">
        <h1 class="text-center mb-4">Listings</h1>
        <div id="listingContainer" class="row justify-content-center"></div>
        
        <div class="d-flex justify-content-center align-items-center gap-3 m-4">
          <button id="prevBtn" class="btn btn-secondary btn-sm">Previous</button>
          <span id="page-number"></span>
          <button id="nextBtn" class="btn btn-secondary btn-sm">Next</button>
        </div>
      </section>
    `;

  try {
    const allListings = await fetchAllListings();
    const sortOptions = document.getElementById('sortOptions');

    sortOptions.addEventListener('change', () => {
      const selected = sortOptions.value;
      let sortedListings = [...allListings];

      if (selected === 'newest') {
        sortedListings.sort(
          (a, b) => new Date(b.created) - new Date(a.created),
        );
      } else if (selected === 'endingSoon') {
        const now = new Date();
        sortedListings = sortedListings
          .filter((listing) => new Date(listing.endsAt) > now)
          .sort((a, b) => new Date(a.endsAt) - new Date(b.endsAt));
      }

      setupPagination(sortedListings);
    });

    setupHomeControls();
    searchBar(allListings);
    setupPagination(allListings);
    filtersDropdown(allListings);
  } catch (error) {
    app.innerHTML = `<p>Something went wrong</p>`;
    console.error(error);
  }
}
