import { Router } from "express";
import { matchController } from "./match.controller.js";

const router = Router();

router.post("/", matchController.createMatch);
router.get("/", matchController.getAllMatches);
router.get("/query1", matchController.getQuery1Matches);
router.get("/query7", matchController.getQuery7Matches);
router.get("/:id", matchController.getMatchById);
router.patch("/:id", matchController.updateMatch);
router.delete("/:id", matchController.deleteMatch);

export const matchRoute = router;
