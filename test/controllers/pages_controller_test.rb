require "test_helper"

class PagesControllerTest < ActionDispatch::IntegrationTest
  test "shows the home page" do
    get root_url

    assert_response :success
  end

  test "shows the home page in Portuguese" do
    get root_url(locale: "pt-PT")

    assert_select "p", "Brevemente."
  end
end
