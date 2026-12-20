from django.test import TestCase

from apps.market.models import Quote

from .models import Holding, PortfolioAccount


class HoldingEndpointsTests(TestCase):
    def setUp(self):
        self.quote = Quote.objects.create(
            symbol="AAPL", name="Apple Inc", sector="Technology", price=100
        )

    def test_create_holding_succeeds_for_known_symbol(self):
        resp = self.client.post(
            "/api/portfolio/holdings/",
            {"symbol": "aapl", "quantity": 10, "average_cost": 90},
            content_type="application/json",
        )
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(Holding.objects.count(), 1)
        self.assertEqual(PortfolioAccount.objects.count(), 1)

    def test_create_holding_rejects_unknown_symbol(self):
        resp = self.client.post(
            "/api/portfolio/holdings/",
            {"symbol": "ZZZZ", "quantity": 1, "average_cost": 1},
            content_type="application/json",
        )
        self.assertEqual(resp.status_code, 400)
        self.assertEqual(Holding.objects.count(), 0)

    def test_create_holding_rejects_non_positive_quantity(self):
        resp = self.client.post(
            "/api/portfolio/holdings/",
            {"symbol": "AAPL", "quantity": 0, "average_cost": 1},
            content_type="application/json",
        )
        self.assertEqual(resp.status_code, 400)

    def test_delete_holding_removes_it(self):
        account = PortfolioAccount.objects.create(pk=1)
        holding = Holding.objects.create(
            account=account, quote=self.quote, quantity=5, average_cost=80
        )
        resp = self.client.delete(f"/api/portfolio/holdings/{holding.pk}/")
        self.assertEqual(resp.status_code, 204)
        self.assertFalse(Holding.objects.filter(pk=holding.pk).exists())

    def test_delete_unknown_holding_returns_404(self):
        resp = self.client.delete("/api/portfolio/holdings/999999/")
        self.assertEqual(resp.status_code, 404)
