import React from "react";

const GalleryPage = () => {
  return (
    <>
      {/* Page Title */}
      <section
        className="page-title"
        style={{ backgroundImage: "url(assets/images/background/11.jpg)",height: "300px" }}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">Gallery</div>
              <h2 className="page-title_heading">Gallery</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <a href="/">Home</a>
              </li>
              <li>Gallery</li>
            </ul>
          </div>
        </div>
      </section>
      {/* End Page Title */}

      {/* Gallery Section */}
      <section className="gallery-three">
        <div className="auto-container">
          <div className="row clearfix">
            {/* Gallery Item 1 */}
            <div className="gallery-one_block col-lg-4 col-md-4 col-sm-6">
              <div className="gallery-one_block-inner">
                <div className="gallery-one_block-image">
                  <img src="/uploads/img1.png" alt="Gallery 1" />
                  <div className="gallery-one_block-overlay">
                    <a
                      href="/uploads/img1.png"
                      className="lightbox-image gallery-one_block-icon flaticon-plus-symbol"
                      data-fancybox="gallery"
                    ></a>
                  </div>
                </div>
              </div>
            </div>

            {/* Gallery Item 2 */}
            <div className="gallery-one_block col-lg-4 col-md-4 col-sm-6">
              <div className="gallery-one_block-inner">
                <div className="gallery-one_block-image">
                  <img src="/uploads/img2.png" alt="Gallery 2" />
                  <div className="gallery-one_block-overlay">
                    <a
                      href="/uploads/img2.png"
                      className="lightbox-image gallery-one_block-icon flaticon-plus-symbol"
                      data-fancybox="gallery"
                    ></a>
                  </div>
                </div>
              </div>
            </div>

            {/* Gallery Item 3 */}
            <div className="gallery-one_block col-lg-4 col-md-4 col-sm-6">
              <div className="gallery-one_block-inner">
                <div className="gallery-one_block-image">
                  <img src="/uploads/img3.png" alt="Gallery 3" />
                  <div className="gallery-one_block-overlay">
                    <a
                      href="/uploads/img3.png"
                      className="lightbox-image gallery-one_block-icon flaticon-plus-symbol"
                      data-fancybox="gallery"
                    ></a>
                  </div>
                </div>
              </div>
            </div>

            {/* Add more items manually below */}
          </div>
        </div>
      </section>
      {/* End Gallery Section */}
    </>
  );
};

export default GalleryPage;
